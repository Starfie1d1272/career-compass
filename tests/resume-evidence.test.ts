import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { validateResumeAndWriteEvidence } from '../src/host/evidence.ts'
import {
  compileResumeDocument,
  packBlocksPreservingPointers,
  parseResumeYaml,
} from '../src/resume/index.ts'
import { sha256HexClient } from '../src/client/sha256.ts'

describe('resume evidence pointers, hidden items, order, pagination, and ambiguity', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'dsh-career-ev-'))
    await mkdir(join(root, 'career', 'experiences'), { recursive: true })
    await mkdir(join(root, 'career', 'resumes'), { recursive: true })
  })

  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })

  it('preserves raw YAML JSON Pointers across hidden items, order reordering, and pagination', async () => {
    await writeFile(
      join(root, 'career', 'experiences', 'field-study.md'),
      '---\nid: field-study\ntitle: 观测数据清理\n---\n本人整理观测数据并标注异常样本。\n',
      'utf8',
    )

    const yaml = `
schema:
  version: "1.0"
document:
  language: zh-hans
basics:
  name: 测试学生
order:
  - basics
  - skills
  - projects
sections:
  - id: hidden-sec
    type: work
    visible: false
    items:
      - name: 隐藏公司
        position: 实习
        startDate: "2024-01"
        summary:
          - 不应出现的隐藏要点
  - id: projects
    type: projects
    items:
      - name: 隐藏项目
        visible: false
        startDate: "2024-05"
        summary:
          - 同样隐藏
      - name: 观测数据清理
        startDate: "2025-09"
        summary:
          - 整理观测数据并标注异常样本
  - id: skills
    type: skills
    items:
      - name: 语言
        keywords:
          - Python
`
    await writeFile(join(root, 'career', 'resumes', 'job-1.resume.yml'), yaml, 'utf8')

    // Raw pointer must be /sections/1/items/1/summary/0 (NOT /sections/0/items/0/summary/0)
    const parsed = parseResumeYaml(yaml)
    expect(parsed.ok).toBe(true)
    if (!parsed.ok) return

    const model = compileResumeDocument(parsed.document)
    // Order moved skills before projects
    expect(model.sections.map((s) => s.id)).toEqual(['skills', 'projects'])
    const projectsSec = model.sections.find((s) => s.id === 'projects')
    expect(projectsSec?.variant).toBe('entries')
    if (projectsSec?.variant === 'entries') {
      expect(projectsSec.entries).toHaveLength(1)
      expect(projectsSec.entries[0].bulletItems[0].pointer).toBe('/sections/1/items/1/summary/0')

      // Pagination preserves pointer verbatim
      const pages = packBlocksPreservingPointers(
        [
          { pointer: '/fake/first', height: 600 },
          { pointer: projectsSec.entries[0].bulletItems[0].pointer, height: 600 },
        ],
        800,
      )
      expect(pages).toHaveLength(2)
      expect(pages[1][0].pointer).toBe('/sections/1/items/1/summary/0')
    }

    const res = await validateResumeAndWriteEvidence(root, {
      job_key: 'job-1',
      claims: [
        {
          text: '整理观测数据并标注异常样本',
          sources: [{ id: 'field-study', quote: '本人整理观测数据并标注异常样本' }],
        },
      ],
      excluded: [{ text: '将误差降低 80%', reason: '没有实测基线或对照数据' }],
    })

    expect(res.ok).toBe(true)
    if (!res.ok) return
    expect(res.evidence.claims[0].pointer).toBe('/sections/1/items/1/summary/0')
    expect(res.evidence.claims[0].verified).toBe(true)
    expect(res.evidence.excluded).toHaveLength(1)
    expect(res.evidence.needs_review).toHaveLength(0)

    // Client SHA-256 matches Host SHA-256 exactly
    expect(await sha256HexClient(yaml)).toBe(res.evidence.resume_sha256)
  })

  it('flags identical-text ambiguity in needs_review without guessing pointer, and disambiguates via itemName', async () => {
    await writeFile(
      join(root, 'career', 'experiences', 'shared.md'),
      '---\nid: shared\ntitle: 共用\n---\n负责编写自动化数据校验脚本。\n',
      'utf8',
    )

    const yaml = `
schema:
  version: "1.0"
document:
  language: zh-hans
basics:
  name: 测试学生
sections:
  - id: projects
    type: projects
    items:
      - name: 项目甲
        startDate: "2025-01"
        summary:
          - 编写自动化数据校验脚本
      - name: 项目乙
        startDate: "2025-06"
        summary:
          - 编写自动化数据校验脚本
`
    await writeFile(join(root, 'career', 'resumes', 'job-amb.resume.yml'), yaml, 'utf8')

    // Without itemName -> ambiguous
    const ambRes = await validateResumeAndWriteEvidence(root, {
      job_key: 'job-amb',
      claims: [
        {
          text: '编写自动化数据校验脚本',
          sources: [{ id: 'shared', quote: '负责编写自动化数据校验脚本' }],
        },
      ],
    })
    expect(ambRes.ok).toBe(true)
    if (!ambRes.ok) return
    expect(ambRes.evidence.claims[0].pointer).toBeUndefined()
    expect(ambRes.evidence.claims[0].verified).toBe(false)
    expect(ambRes.evidence.needs_review[0].reason).toBe('ambiguous')
    expect(ambRes.evidence.needs_review[0].candidates).toEqual([
      '/sections/0/items/0/summary/0',
      '/sections/0/items/1/summary/0',
    ])

    // With itemName -> uniquely resolved
    const disRes = await validateResumeAndWriteEvidence(root, {
      job_key: 'job-amb',
      claims: [
        {
          text: '编写自动化数据校验脚本',
          itemName: '项目乙',
          sources: [{ id: 'shared', quote: '负责编写自动化数据校验脚本' }],
        },
      ],
    })
    expect(disRes.ok).toBe(true)
    if (!disRes.ok) return
    expect(disRes.evidence.claims[0].pointer).toBe('/sections/0/items/1/summary/0')
    expect(disRes.evidence.claims[0].verified).toBe(true)

    // External edit invalidates resume_sha256
    const diskEv = JSON.parse(await readFile(disRes.evidence_path, 'utf8'))
    const mutatedHash = await sha256HexClient(`${yaml}\n# modified\n`)
    expect(mutatedHash).not.toBe(diskEv.resume_sha256)
  })
})
