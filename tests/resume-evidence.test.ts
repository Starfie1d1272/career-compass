import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  buildStandalonePrintHtml,
  compileResumeDocument,
  enumerateVisibleBullets,
  parseResumeYaml,
  renderInlineMd,
} from '../src/resume/index.ts'
import { sha256Hex, validateResumeAndWriteEvidence } from '../src/core/evidence.ts'
import { sha256HexClient } from '../src/ui/sha256.ts'

function hasUndefinedValue(value: unknown): boolean {
  if (value === undefined) return true
  if (Array.isArray(value)) return value.some((item) => hasUndefinedValue(item))
  if (value !== null && typeof value === 'object') {
    for (const v of Object.values(value as Record<string, unknown>)) {
      if (hasUndefinedValue(v)) return true
    }
  }
  return false
}

describe('resume evidence pointers, pure JSON validation, safe markdown, and render parity', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'career-compass-res-'))
    await mkdir(join(root, 'career', 'experiences'), { recursive: true })
    await mkdir(join(root, 'career', 'resumes'), { recursive: true })
  })

  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })

  it('keeps raw YAML JSON Pointers invariant across hidden sections/items and order sorting', () => {
    const yaml = `
schema:
  version: "1.0"
document:
  title: 指针不变性测试
  language: zh-hans
order:
  - basics
  - projects
  - work
basics:
  name: 林晓
sections:
  - id: hidden-sec
    type: awards
    visible: false
    items:
      - name: 隐藏奖项
        awarder: 测试方
        date: "2024-01"
        summary:
          - 不应出现的要点
  - id: work
    type: work
    items:
      - name: 隐藏实习
        position: 实习生
        startDate: "2024-06"
        visible: false
        summary:
          - 隐藏经历要点
      - name: 可见实习
        position: 工程师
        startDate: "2025-01"
        summary:
          - 整理评测集并记录复现步骤
  - id: projects
    type: projects
    items:
      - name: 校内工具
        startDate: "2025-06"
        summary:
          - 编写数据校验脚本
`
    const parsed = parseResumeYaml(yaml)
    expect(parsed.ok).toBe(true)
    if (!parsed.ok) return

    const model = compileResumeDocument(parsed.document)
    expect(model.sections.map((s) => s.id)).toEqual(['projects', 'work'])

    const visible = enumerateVisibleBullets(parsed.document)
    const byText = new Map(visible.map((b) => [b.text, b.pointer]))
    expect(byText.get('整理评测集并记录复现步骤')).toBe('/sections/1/items/1/summary/0')
    expect(byText.get('编写数据校验脚本')).toBe('/sections/2/items/0/summary/0')
  })

  it('flags empty sources and empty quotes as needs_review, strips undefined keys, and matches client raw-byte SHA-256', async () => {
    await writeFile(
      join(root, 'career', 'experiences', 'proj-a.md'),
      '---\nid: proj-a\ntitle: 测试项目\n---\n\n本人负责整理评测集并记录复现步骤。\n',
      'utf8',
    )

    const yamlWithTrailingNewline = `schema:\n  version: "1.0"\ndocument:\n  title: 证据测试\n  language: zh-hans\nbasics:\n  name: 林晓\n  email: lin@example.invalid\n  url: https://lin.example.invalid\n  photo: https://lin.example.invalid/avatar.png\n  profiles:\n    - network: GitHub\n      username: linxiao\n      url: https://github.com/linxiao\nsections:\n  - id: projects\n    type: projects\n    items:\n      - name: 项目甲\n        startDate: "2025-01"\n        summary:\n          - 有效摘录要点\n          - 空来源要点\n          - 空摘录要点\n          - 未关联要点\n`
    const resumePath = join(root, 'career', 'resumes', 'job-1.resume.yml')
    await writeFile(resumePath, yamlWithTrailingNewline, 'utf8')

    const res = await validateResumeAndWriteEvidence(root, {
      job_key: 'job-1',
      claims: [
        {
          text: '有效摘录要点',
          sources: [{ id: 'proj-a', quote: '本人负责整理评测集并记录复现步骤' }],
        },
        {
          text: '空来源要点',
          sources: [],
        },
        {
          text: '空摘录要点',
          sources: [{ id: 'proj-a', quote: '   ' }],
        },
      ],
      excluded: [{ text: '效率提升 80%', reason: '无基线' }],
    })

    expect(res.ok).toBe(true)
    if (!res.ok) return

    // P0 #2: zero explicit undefined keys anywhere in the result
    expect(hasUndefinedValue(res)).toBe(false)

    // P0 #2: exact SHA-256 parity between Host Node crypto and Client Web Crypto on raw bytes
    const rawBytes = new Uint8Array(Buffer.from(yamlWithTrailingNewline, 'utf8'))
    const hostHash = sha256Hex(rawBytes)
    const clientHash = await sha256HexClient(rawBytes)
    expect(res.evidence.resume_sha256).toBe(hostHash)
    expect(clientHash).toBe(hostHash)

    // P0 #3: only claim with non-empty matched quote is verified
    expect(res.evidence.claims[0].verified).toBe(true)
    expect(res.evidence.claims[1].verified).toBe(false)
    expect(res.evidence.claims[2].verified).toBe(false)
    expect(res.evidence.needs_review.map((n) => n.reason)).toEqual([
      'missing_source',
      'empty_quote',
      'missing_claim',
    ])
    expect(res.evidence.needs_review.at(-1)?.candidates).toEqual(['/sections/0/items/0/summary/3'])

    // P1 #8: photo, personal website URL, and social link appear in standalone print HTML
    const parsed = parseResumeYaml(yamlWithTrailingNewline)
    if (!parsed.ok) throw new Error('expected valid yaml')
    const printHtml = buildStandalonePrintHtml(compileResumeDocument(parsed.document))
    expect(printHtml).toContain('https://lin.example.invalid/avatar.png')
    expect(printHtml).toContain('href="https://lin.example.invalid"')
    expect(printHtml).toContain('href="https://github.com/linxiao"')
    expect(printHtml).toContain('mailto:lin@example.invalid')
  })

  it('sanitizes raw HTML and unsafe link protocols in shared inline Markdown renderer', () => {
    const html = renderInlineMd(
      '**重点** [官网](https://example.invalid) [危险](javascript:alert(1)) <script>alert(1)</script> <img src=x onerror=alert(1)>',
    )
    expect(html).toContain('<strong>重点</strong>')
    expect(html).toContain('href="https://example.invalid"')
    expect(html).not.toContain('<script>')
    expect(html).not.toContain('<img')
    expect(html).not.toContain('javascript:')
    expect(html).toContain('&lt;script&gt;')
  })

  it('rejects resume_path escaping workspace boundary', async () => {
    await expect(
      validateResumeAndWriteEvidence(root, {
        job_key: 'job-escape',
        resume_path: '../../etc/passwd',
      }),
    ).rejects.toThrow('路径越界')
  })
})
