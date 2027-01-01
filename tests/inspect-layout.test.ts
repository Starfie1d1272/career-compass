import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { detectChromeExecutable, inspectResumeLayout } from '../src/resume/inspect-layout.ts'

const SHORT_RESUME = `
schema:
  version: "1.0"
document:
  title: 单页测试简历
  language: zh-hans
basics:
  name: 测试候选人
  headline: 软件产品经理 | 2027届
  email: test@example.invalid
  summary:
    - 具备产品拆解与工程协作能力，独立交付校内工具。
order: ["education", "projects"]
sections:
  - id: education
    type: education
    title: 教育背景
    items:
      - id: edu-1
        institution: 示例大学
        degree: 本科
        area: 计算机科学
        startDate: "2023-09"
        endDate: "2027-06"
  - id: projects
    type: projects
    title: 核心项目
    items:
      - id: proj-1
        name: 示例项目
        description: 项目负责人
        startDate: "2025-09"
        summary:
          - 负责需求拆解与原型验证，完成首轮内部试用并收集反馈。
`

const OVERFLOW_RESUME = `
schema:
  version: "1.0"
document:
  title: 超页测试简历
  language: zh-hans
basics:
  name: 测试候选人
  headline: AI 软件产品经理 | 2027届
  email: test@example.invalid
  summary:
    - 具备复杂系统拆解、数据分析与跨团队推进能力。
order: ["education", "projects", "work"]
sections:
  - id: education
    type: education
    title: 教育背景
    items:
      - id: edu-1
        institution: 示例大学
        degree: 本科
        area: 计算机科学
        startDate: "2023-09"
        endDate: "2027-06"
  - id: projects
    type: projects
    title: 核心项目经历
    items:
${Array.from({ length: 12 }, (_, i) => `      - id: proj-${i + 1}
        name: 复杂项目条目 ${i + 1}
        description: 核心负责人
        startDate: "2025-01"
        endDate: "2026-01"
        summary:
          - 围绕真实用户痛点完成端到端调研与方案设计，结合自动化测试与指标看板推进多轮迭代，累计覆盖多批真实使用者并沉淀可复用的操作规范与排查清单。
          - 在多方协作场景中主动梳理验收标准与边界条件，降低返工成本并保证核心链路按期稳定上线，同时记录关键异常案例供后续版本持续复盘优化。`).join('\n')}
  - id: work
    type: work
    title: 实习经历
    items:
      - id: work-1
        name: 示例科技
        position: 产品实习生
        startDate: "2026-06"
        endDate: "2026-09"
        summary:
          - 协同研发与运营定位核心流程卡点，输出改版方案并完成上线后追踪复盘。
`

describe('inspectResumeLayout', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'career-compass-inspect-'))
  })

  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })

  it('gracefully falls back when no browser is available (CHROME_PATH empty)', async () => {
    const resumePath = join(root, 'short.resume.yml')
    await writeFile(resumePath, SHORT_RESUME, 'utf8')

    expect(detectChromeExecutable({ CHROME_PATH: '' })).toBeNull()
    const res = await inspectResumeLayout({
      resumePath,
      workspaceRoot: root,
      preset: 'balanced',
      env: { CHROME_PATH: '' },
    })

    expect(res.ok).toBe(true)
    expect(res.browserAvailable).toBe(false)
    expect(res.pageHeightPx).toBe(1123)
    expect(res.message).toBeTruthy()
  })

  it('returns ok: false for invalid YAML without throwing', async () => {
    const badPath = join(root, 'bad.resume.yml')
    await writeFile(badPath, 'schema:\n  version: "9.9"\n', 'utf8')

    const res = await inspectResumeLayout({
      resumePath: badPath,
      workspaceRoot: root,
      env: { CHROME_PATH: '' },
    })

    expect(res.ok).toBe(false)
    expect(res.errors?.length).toBeGreaterThan(0)
  })

  it('measures real A4 pagination when local Chrome/Chromium is available', async () => {
    const chrome = detectChromeExecutable()
    if (!chrome) return

    const shortPath = join(root, 'short.resume.yml')
    const overflowPath = join(root, 'overflow.resume.yml')
    await writeFile(shortPath, SHORT_RESUME, 'utf8')
    await writeFile(overflowPath, OVERFLOW_RESUME, 'utf8')

    const shortRes = await inspectResumeLayout({ resumePath: shortPath, workspaceRoot: root, preset: 'balanced' })
    expect(shortRes.ok).toBe(true)
    expect(shortRes.browserAvailable).toBe(true)
    expect(shortRes.pageCount).toBe(1)
    expect(shortRes.overflowPx).toBe(0)
    expect(shortRes.pageHeightPx).toBe(1123)

    const overRes = await inspectResumeLayout({ resumePath: overflowPath, workspaceRoot: root, preset: 'balanced' })
    expect(overRes.ok).toBe(true)
    expect(overRes.browserAvailable).toBe(true)
    expect(overRes.pageCount).toBeGreaterThanOrEqual(2)
    expect(overRes.overflowPx).toBeGreaterThan(0)
    expect(overRes.recommendation).toContain('超出')

    const inlineCodeResume = `
schema:
  version: "1.0"
document:
  title: 行内代码孤行测试
  language: zh-hans
basics:
  name: 测试候选人
order: ["projects"]
sections:
  - id: projects
    type: projects
    title: 核心项目
    items:
      - id: proj-1
        name: 检索工具
        startDate: "2025-09"
        summary:
          - "支持命令行 \`grep\` 快速检索并输出匹配结果。"
`
    const codePath = join(root, 'inline-code.resume.yml')
    await writeFile(codePath, inlineCodeResume, 'utf8')
    const codeRes = await inspectResumeLayout({ resumePath: codePath, workspaceRoot: root, preset: 'balanced' })
    expect(codeRes.ok).toBe(true)
    expect(codeRes.browserAvailable).toBe(true)
    expect(codeRes.orphanBullets).toEqual([])
  }, 100_000) // Three sequential Chrome measurements, each independently capped at 30 seconds.
})
