/**
 * @vitest-environment jsdom
 */
import { parseCsvObjects } from '../src/core/csv.ts'
import { jobFromCsvRow } from '../src/core/job-types.ts'
import { mkdtemp, rm, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createElement } from 'react'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { apply as applyHost, executeCareerCommand, readJobs, upsertJob } from '../src/dsh/host/index.ts'
import {
  apply as applyClient,
  CAREER_PANEL_ID,
  CareerMainPage,
  CareerNavIcon,
  createDshCareerAdapter,
  decorateAndSortJobs,
  derivePrimaryAction,
  inject as clientInject,
  JobsTab,
  ResumePreview,
  sha256HexClient,
} from '../src/dsh/client/index.ts'
import { JobsBoard } from '../src/ui/JobsBoard.tsx'
import { MarkdownReader } from '../src/ui/MarkdownReader.tsx'
import { HistoryView } from '../src/ui/MaterialsView.tsx'
import { TextDocument } from '../src/ui/KnowledgeView.tsx'
import { workbench } from '../src/core/workbench.ts'
import type { ApplicationSummaryItem } from '../src/core/applications.ts'
import type { CareerUiAdapter } from '../src/ui/adapter.ts'
import type { ClientContext, HostContext, SidebarRightTabDefinition, SkillProvider } from '../src/dsh/types.ts'

describe('DSH dual-shell wiring, real host contracts, and shared UI behavior', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'career-compass-wire-'))
  })

  afterEach(async () => {
    cleanup()
    await rm(root, { recursive: true, force: true })
  })

  it('registers host tools, /career command, and bundled skill provider cleanly', async () => {
    const tools: string[] = []
    const commands: string[] = []
    let provider: SkillProvider | null = null

    const mockHost: HostContext = {
      tools: {
        register: (def) => {
          tools.push(def.name)
          return () => {}
        },
      },
      commands: {
        register: (reg) => {
          commands.push(reg.name)
          return () => {}
        },
      },
      skills: {
        registerProvider: (factory) => {
          provider = factory({ invalidate: () => {} })
          return () => {}
        },
      },
    }

    applyHost(mockHost)
    expect(tools).toEqual([
      'career_upsert_job',
      'career_update_status',
      'career_validate_resume',
      'career_record_application',
      'career_context',
      'career_check',
      'career_migrate',
      'career_revise',
      'career_impact',
      'career_review',
      'career_material',
    ])
    expect(commands).toEqual(['career'])
    expect(provider).not.toBeNull()

    const listRes = await provider!.list({})
    expect(listRes.complete).toBe(true)
    expect(listRes.candidates[0].name).toBe('career')
    const skillDef = await provider!.get(listRes.candidates[0], {})
    expect(skillDef?.content).toContain('Career Compass')
  })

  it('registers DSH client guide entry, bytes-complete preview, and archived resume tab viewer', () => {
    const registeredTabs: SidebarRightTabDefinition[] = []
    const registeredPreviews: Array<{ id: string; loading: string }> = []

    const mockClient: ClientContext = {
      slots: { inject: () => () => {}, register: () => () => {} },
      remote: {
        commands: { execute: vi.fn() },
        workspaceFiles: { read: vi.fn() },
      },
      sidebarRight: { openResource: vi.fn() },
      sidebarRightTabs: {
        register: (def) => {
          registeredTabs.push(def)
          return () => {}
        },
      },
      documentPreviews: {
        register: (def) => {
          registeredPreviews.push({ id: def.id, loading: def.loading })
          return () => {}
        },
      },
      effect: (cb) => {
        cb()
      },
    }

    applyClient(mockClient)

    const jobsTab = registeredTabs.find((t) => t.kind === 'career-jobs')
    expect(jobsTab?.guide?.length).toBe(1)
    expect(jobsTab?.guide?.[0].title()).toBe('岗位看板')

    const archivedTab = registeredTabs.find((t) => t.kind === 'career-resume')
    expect(
      archivedTab?.canOpen?.('dsh-resource://file/session/s1/career/applications/app-1/resume.yml'),
    ).toBe(true)

    expect(registeredPreviews[0].loading).toBe('bytes-complete')
  })

  it('executes /career toggle-follow and mark-applied directly without model turn', async () => {
    const created = await upsertJob(root, {
      company: '星河智能',
      batch: '2027秋招',
      role: '模型评测工程师',
    })
    if (created.status !== 'created') throw new Error('expected created')
    const key = created.job.job_key

    const toggleRes = await executeCareerCommand(root, `toggle-follow ${key}`)
    expect(toggleRes.kind).toBe('success')
    expect((await readJobs(root))[0].followed).toBe(true)

    const applyRes = await executeCareerCommand(root, `mark-applied ${key}`)
    expect(applyRes.kind).toBe('success')
    expect((await readJobs(root))[0].stage).toBe('applied')
  })

  it('derives row primary action from both availability and stage (closed exploring != tailor_resume)', () => {
    const base = {
      job_key: 'j1',
      company: 'A',
      batch: '2027',
      role: 'R',
      location: '',
      source_url: '',
      verified_at: '',
      assessment: '',
      followed: false,
      deadline: '',
      follow_up_on: '',
      next_action: '',
    }

    expect(derivePrimaryAction({ ...base, availability: 'closed', stage: 'exploring' }).kind).toBe(
      'view_progress',
    )
    expect(derivePrimaryAction({ ...base, availability: 'open', stage: 'exploring' }).kind).toBe(
      'tailor_resume',
    )
    expect(derivePrimaryAction({ ...base, availability: 'open', stage: 'preparing' }).kind).toBe(
      'mark_applied',
    )
    expect(derivePrimaryAction({ ...base, availability: 'closed', stage: 'interview' }).kind).toBe(
      'mock_interview',
    )

    const rows = decorateAndSortJobs(
      [
        { ...base, job_key: 'offer', availability: 'open', stage: 'offer', deadline: '2026-12-22', verified_at: '2026-12-10' },
        { ...base, job_key: 'soon', availability: 'open', stage: 'preparing', deadline: '2026-12-25', verified_at: '2026-12-18' },
        { ...base, job_key: 'closed-followed', availability: 'closed', stage: 'exploring', followed: true, follow_up_on: '2026-12-20', verified_at: '2026-12-21' },
        { ...base, job_key: 'unknown-active', availability: 'unknown', stage: 'exploring', verified_at: '2026-12-14' },
      ],
      '2026-12-21',
    )
    expect(rows.map((r) => r.job.job_key)).toEqual(['soon', 'unknown-active', 'offer', 'closed-followed'])

    const byVerified = decorateAndSortJobs(
      [
        { ...base, job_key: 'old', availability: 'open', stage: 'exploring', verified_at: '2026-12-10' },
        { ...base, job_key: 'newest', availability: 'closed', stage: 'exploring', verified_at: '2026-12-21' },
        { ...base, job_key: 'mid', availability: 'open', stage: 'exploring', verified_at: '2026-12-15' },
      ],
      '2026-12-21',
      'verified_at',
    )
    expect(byVerified.map((r) => r.job.job_key)).toEqual(['newest', 'mid', 'old'])
  })

  it('JobsBoard toggles hide-closed chip and switches sort order to verified_at', async () => {
    const adapter: CareerUiAdapter = {
      mode: 'web',
      readBytes: async () => null,
      readText: vi.fn(async (relPath: string) => {
        if (relPath === 'career/jobs/jobs.csv') {
          return [
            'job_key,company,batch,role,location,source_url,verified_at,availability,assessment,stage,followed,deadline,follow_up_on,next_action',
            'open-old,开放公司,2027,产品,深圳,,2026-12-10,open,,exploring,false,,,',
            'closed-new,关闭公司,2027,运营,深圳,,2026-12-21,closed,,exploring,false,,,',
          ].join('\n')
        }
        return null
      }),
      watchPath: () => () => {},
      listApplications: async () => [],
      openDocument: vi.fn(),
      toggleFollow: vi.fn(async () => ({ ok: true })),
      markApplied: vi.fn(async () => ({ ok: true })),
      updateStage: vi.fn(async () => ({ ok: true })),
      triggerAgent: vi.fn(async ({ prompt }) => ({ ok: true, mode: 'copied' as const, message: 'ok', prompt })),
    }

    const { container } = render(createElement(JobsBoard, { adapter }))
    await waitFor(() => expect(screen.getByTestId('career-jobs-board')).toBeTruthy())

    const rowKeys = () => Array.from(container.querySelectorAll('.dsh-career-row')).map((el) => el.getAttribute('data-job-key'))
    expect(rowKeys()).toEqual(['open-old', 'closed-new'])

    fireEvent.change(screen.getByTestId('jobs-sort-select'), { target: { value: 'verified_at' } })
    expect(rowKeys()).toEqual(['closed-new', 'open-old'])

    fireEvent.click(screen.getByTestId('toggle-hide-closed'))
    expect(rowKeys()).toEqual(['open-old'])
  })

  it('JobsTab uses requestId+mode on session.prompt, subscribes via resources.source(), and re-enables button after send', async () => {
    const promptSpy = vi.fn().mockResolvedValue({ ok: true, value: { accepted: true } })
    const cmdSpy = vi.fn().mockResolvedValue({
      ok: true,
      value: { result: { kind: 'success', text: 'ok' } },
    })
    const sourceSubscribeSpy = vi.fn(() => () => {})
    const sourceSpy = vi.fn(() => ({
      getSnapshot: () => ({ status: 'live' as const, value: { absolutePath: '/x', version: 'v1' } }),
      subscribe: sourceSubscribeSpy,
    }))

    const csv = [
      'job_key,company,batch,role,location,source_url,verified_at,availability,assessment,stage,followed,deadline,follow_up_on,next_action',
      'job-a,星河智能,2027秋招,评测工程师,深圳,https://example.invalid/a,2026-12-21,open,偏复现失败,exploring,true,2026-12-26,,确认职责',
    ].join('\n')

    const ctx: ClientContext = {
      slots: { inject: () => () => {}, register: () => () => {} },
      remote: {
        commands: { execute: cmdSpy },
        session: { prompt: promptSpy },
        workspaceFiles: {
          read: vi.fn().mockResolvedValue({ ok: true, value: { text: csv, absolutePath: '/x', version: '1', offset: 1, lines: 2, eof: true } }),
          readBytes: vi.fn().mockResolvedValue({
            ok: true,
            value: { data: new TextEncoder().encode(csv), absolutePath: '/x', version: '1', offset: 0, eof: true },
          }),
        },
      },
      resources: { source: sourceSpy },
      sidebarRight: { openResource: vi.fn() },
      sidebarRightTabs: { register: () => () => {} },
      effect: () => {},
    }

    render(createElement(JobsTab, { sessionId: 's1', ctx }))
    await waitFor(() => expect(screen.getByTestId('career-jobs-board')).toBeTruthy())

    expect(sourceSpy).toHaveBeenCalledWith('dsh-resource://file/session/s1/career/jobs/jobs.csv')
    expect(sourceSubscribeSpy).toHaveBeenCalled()

    const recheckBtn = screen.getByRole('button', { name: '复查关注岗位' }) as HTMLButtonElement
    fireEvent.click(recheckBtn)
    await waitFor(() => expect(promptSpy).toHaveBeenCalledTimes(1))

    const callArg = promptSpy.mock.calls[0][0]
    expect(callArg.requestId).toBeTruthy()
    expect(callArg.mode).toBe('queue')
    expect(callArg.sessionId).toBe('s1')

    // Button recovers to enabled after send settles
    await waitFor(() => expect(recheckBtn.disabled).toBe(false))
  })

  it('ResumePreview hides excluded banner, shows experience title without JSON Pointer or loud badge, warns on draft drift, and freezes archived snapshots', async () => {
    const validYaml = `schema:\n  version: "1.0"\ndocument:\n  title: 测试简历\n  language: zh-hans\nbasics:\n  name: 林晓\nsections:\n  - id: projects\n    type: projects\n    items:\n      - name: 观测数据清理\n        startDate: "2025-09"\n        summary:\n          - 整理观测数据并标注异常样本\n`
    const yamlBytes = new TextEncoder().encode(validYaml)
    const hash = await sha256HexClient(yamlBytes)
    const ev = {
      version: 1,
      resume_sha256: hash,
      generated_at: '2026-12-21T00:00:00.000Z',
      claims: [
        {
          text: '整理观测数据并标注异常样本',
          pointer: '/sections/0/items/0/summary/0',
          sources: [{ id: 'lab-data', quote: '原摘录已被修改' }],
          verified: true,
        },
      ],
      excluded: [{ text: '误差降低 80%', reason: '缺少基线' }],
      needs_review: [],
    }

    const mockCtx: ClientContext = {
      slots: { inject: () => () => {}, register: () => () => {} },
      remote: {
        commands: { execute: vi.fn() },
        workspaceFiles: {
          read: vi.fn(),
          readBytes: vi.fn(async (_sid: string, path: string) => {
            if (path.endsWith('evidence.json')) {
              return {
                ok: true as const,
                value: { data: new TextEncoder().encode(JSON.stringify(ev)), absolutePath: path, version: '1', offset: 0, eof: true },
              }
            }
            if (path.endsWith('lab-data.md')) {
              return {
                ok: true as const,
                value: {
                  data: new TextEncoder().encode('---\nid: lab-data\ntitle: 课题组观测数据清理\n---\n\n这里是全新的经历内容。'),
                  absolutePath: path,
                  version: '1',
                  offset: 0,
                  eof: true,
                },
              }
            }
            return { ok: false as const, error: { code: 'ENOENT', message: 'not found' } }
          }),
        },
      },
      sidebarRight: { openResource: vi.fn() },
      sidebarRightTabs: { register: () => () => {} },
      effect: () => {},
    }

    // 1. Current draft hides excluded bar, shows frontmatter title, hides JSON pointer & green "证" pill, detects drift
    render(
      createElement(ResumePreview, {
        sessionId: 's1',
        ctx: mockCtx,
        resourceAddress: 'dsh-resource://file/session/s1/career/resumes/job-a.resume.yml',
        content: { kind: 'bytes', data: yamlBytes },
        addResource: vi.fn(),
        setResources: vi.fn(),
        useResource: () => ({}),
      }),
    )

    await waitFor(() => expect(screen.getByText('摘录匹配 0/1')).toBeTruthy())
    expect(screen.queryByTestId('excluded-claims-bar')).toBeNull()
    expect(screen.queryByText('证')).toBeNull()
    fireEvent.click(screen.getByText('整理观测数据并标注异常样本'))
    await waitFor(() => expect(screen.getByTestId('evidence-drift-warning')).toBeTruthy())
    const drawer = screen.getByTestId('evidence-detail-drawer')
    expect(drawer.textContent).toContain('课题组观测数据清理')
    expect(drawer.textContent).not.toContain('证据定位')
    expect(drawer.textContent).not.toContain('/sections/')
    expect(drawer.textContent).not.toContain('experiences/lab-data.md')
    fireEvent.click(screen.getByRole('button', { name: /复制引用/ }))
    const fallback = await screen.findByLabelText('简历引用') as HTMLTextAreaElement
    expect(fallback.value).toContain('career/resumes/job-a.resume.yml')
    expect(fallback.value).toContain('未要求修改时只讨论')
    expect(fallback.value).toContain('整理观测数据并标注异常样本')

    cleanup()

    // 2. Archived snapshot freezes evidence and does NOT warn on live experience drift
    render(
      createElement(ResumePreview, {
        sessionId: 's1',
        ctx: mockCtx,
        resourceAddress: 'dsh-resource://file/session/s1/career/applications/app-1/resume.yml',
        content: { kind: 'bytes', data: yamlBytes },
        addResource: vi.fn(),
        setResources: vi.fn(),
        useResource: () => ({}),
      }),
    )

    await waitFor(() => expect(screen.getByText('历史投递')).toBeTruthy())
    fireEvent.click(screen.getByText('整理观测数据并标注异常样本'))
    await waitFor(() => expect(screen.getByTestId('evidence-detail-drawer')).toBeTruthy())
    expect(screen.getByTestId('evidence-detail-drawer').textContent).toContain('课题组观测数据清理')
    expect(screen.queryByTestId('evidence-drift-warning')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: /复制引用/ }))
    const archived = await screen.findByLabelText('简历引用') as HTMLTextAreaElement
    expect(archived.value).toContain('已投递快照（只读）')
    expect(archived.value).toContain('career/applications/app-1/resume.yml')
  })

  it('JobsBoard clears stale dossier and latestApp caches and reloads expanded job on refresh and markApplied', async () => {
    let stage = 'preparing'
    let dossierText = '# 星河智能\n\n## JD 原文\n- 初版 JD 摘要'
    let apps: ApplicationSummaryItem[] = []
    let watchCb: (() => void) | null = null

    const adapter: CareerUiAdapter = {
      mode: 'web',
      readBytes: async () => null,
      readText: vi.fn(async (relPath: string) => {
        if (relPath === 'career/jobs/jobs.csv') {
          return [
            'job_key,company,batch,role,location,source_url,verified_at,availability,assessment,stage,followed,deadline,follow_up_on,next_action',
            `job-a,星河智能,2027秋招,评测工程师,深圳,https://example.invalid/a,2026-12-21,open,偏复现失败,${stage},true,2026-12-26,,确认职责`,
          ].join('\n')
        }
        if (relPath === 'career/jobs/dossiers/job-a.md') return dossierText
        return null
      }),
      watchPath: (_relPath, onChange) => {
        watchCb = onChange
        return () => {
          watchCb = null
        }
      },
      listApplications: vi.fn(async () => apps),
      openDocument: vi.fn(),
      toggleFollow: vi.fn(async () => ({ ok: true })),
      markApplied: vi.fn(async () => {
        stage = 'applied'
        dossierText = '# 星河智能\n\n## JD 原文\n- 已更新的 JD 摘要'
        apps = [
          {
            application_id: '20261221-job-a',
            applied_at: '2026-12-21',
            material_source: '当时草稿',
            latest_note: '已官网提交',
            recorded_at: '2026-12-21T00:00:00.000Z',
            has_resume: true,
            has_evidence: true,
            has_pdf: false,
            resume_rel_path: 'career/applications/20261221-job-a/resume.yml',
            outcome_rel_path: 'career/applications/20261221-job-a/outcome.md',
          },
        ]
        return { ok: true }
      }),
      updateStage: vi.fn(async () => ({ ok: true })),
      triggerAgent: vi.fn(async ({ prompt }) => ({
        ok: true,
        mode: 'copied' as const,
        message: 'ok',
        prompt,
      })),
    }

    render(createElement(JobsBoard, { adapter }))
    await waitFor(() => expect(screen.getByTestId('career-jobs-board')).toBeTruthy())

    // Expand job to populate caches
    fireEvent.click(screen.getByText('星河智能'))
    await waitFor(() => expect(screen.getByTestId('job-detail-job-a').textContent).toContain('初版 JD 摘要'))
    expect(screen.queryByTestId('latest-app-job-a')).toBeNull()

    // Click 标记已投 -> triggers loadJobs() which must refresh expanded dossier & latestApp
    fireEvent.click(screen.getByRole('button', { name: '标记已投' }))
    await waitFor(() => expect(screen.getByTestId('latest-app-job-a')).toBeTruthy())
    expect(screen.getByTestId('job-detail-job-a').textContent).toContain('已更新的 JD 摘要')
    expect(screen.getByTestId('latest-app-job-a').textContent).toContain('2026-12-21 · 投递记录')

    // External SSE/watch update refreshes expanded dossier again
    dossierText = '# 星河智能\n\n## JD 原文\n- 推送刷新后的摘要'
    if (watchCb) (watchCb as () => void)()
    await waitFor(() => expect(screen.getByTestId('job-detail-job-a').textContent).toContain('推送刷新后的摘要'))
  })

  it('shows archived business documents and readable routes rather than technical sidecars', async () => {
    const fixture = join(process.cwd(), 'examples/minimal-workspace')
    const data = await workbench(fixture)
    const app = data.applications[0]
    const adapter = {
      openDocument: vi.fn(),
      readText: async (path: string) => readFile(join(fixture, path), 'utf8'),
    } as unknown as CareerUiAdapter
    const { container, rerender } = render(createElement(HistoryView, { data, adapter, initial: app.application_id }))
    expect(container.textContent).toContain('星河智能')
    expect(container.textContent).not.toContain(app.application_id)
    expect(container.textContent).not.toMatch(/evidence\.json|plan\.yml|resume\.yml|web-form\.md/)
    expect(await screen.findByText('编写 Python 校验脚本自动检查字段范围与编码一致性，并保留每次运行的问题清单。')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /简历与出处/ }))
    expect(adapter.openDocument).toHaveBeenCalledWith(app.resume_rel_path)
    fireEvent.click(screen.getByRole('button', { name: /岗位描述/ }))
    const jdPath = `career/applications/${app.application_id}/jd.md`
    expect(adapter.openDocument).toHaveBeenCalledWith(jdPath)
    rerender(createElement(HistoryView, { data: { ...data, issues: [
      ...data.issues, { code: 'archive_drift', path: jdPath, detail: '', severity: 'error' },
    ] }, adapter, initial: app.application_id }))
    fireEvent.click(screen.getByRole('button', { name: /岗位描述.*附件已修改/ }))
    expect(adapter.openDocument).toHaveBeenLastCalledWith(jdPath)
  })

  it('reads frozen JD content and journal entries without stale application metadata', async () => {
    const adapter = {
      readText: async (path: string) => path.endsWith('/jd.md')
        ? '# 示例岗位\n\n## JD · 招聘原文 · 2026-12-21\n岗位职责\n<!-- end:jd -->\n\n## 当批规则与门槛\n全日制本科\n\n## 投递状态\n尚未投递'
        : '# 投递记录 · internal-id\n- job_key: internal-job\n\n## 跟进与反馈日志\n- [2026-12-21] 收到面试邀请',
    } as unknown as CareerUiAdapter
    const { container, rerender } = render(createElement(TextDocument, { adapter, path: 'career/applications/a/jd.md', archivedJd: true }))
    expect(await screen.findByText('岗位职责')).toBeTruthy()
    expect(screen.getByText('全日制本科')).toBeTruthy()
    expect(container.textContent).not.toContain('尚未投递')
    const legacyAdapter = { ...adapter, readText: async () =>
      '# 老岗位档案\n- job_key: old-key\n\n## JD 原文\n旧档案中的岗位职责\n\n## 当批规则与门槛\n本科\n\n## 投递记录\n尚未投递'
    }
    rerender(createElement(TextDocument, { adapter: legacyAdapter, path: 'career/applications/b/jd.md', archivedJd: true }))
    expect(await screen.findByText('旧档案中的岗位职责')).toBeTruthy()
    expect(container.textContent).not.toContain('尚未投递')
    expect(container.textContent).not.toContain('old-key')
    rerender(createElement(TextDocument, { adapter, path: 'career/applications/a/outcome.md' }))
    expect(await screen.findByText(/收到面试邀请/)).toBeTruthy()
    expect(container.textContent).not.toContain('internal-job')
  })

  it('MarkdownReader renders dossier headings, lists, tables, blockquotes, and safe links without raw markdown syntax', () => {
    const md = [
      '# 云杉工具 · 应用开发工程师',
      '',
      '## 基本信息',
      '- 来源链接: https://careers.example.invalid/jobs/app-002',
      '',
      '## JD 原文',
      '> 合成示例 JD',
      '- 负责内部工具迭代',
      '',
      '| 字段 | 填写内容 |',
      '| --- | --- |',
      '| 姓名 | **示例** |',
      '| 链接 | [工作台](https://example.invalid/) |',
      '',
      '<script>alert(1)</script>',
    ].join('\n')

    const { container } = render(createElement(MarkdownReader, { content: md }))
    expect(container.querySelector('h1')?.textContent).toBe('云杉工具 · 应用开发工程师')
    expect(container.querySelector('h2')?.textContent).toBe('基本信息')
    expect(container.querySelector('blockquote')?.textContent).toContain('合成示例 JD')
    expect(container.querySelector('a')?.getAttribute('href')).toBe('https://careers.example.invalid/jobs/app-002')
    expect(container.querySelector('script')).toBeNull()
    expect(container.querySelector('table thead th')?.textContent).toBe('字段')
    expect(container.querySelectorAll('table tbody tr')).toHaveLength(2)
    expect(container.querySelector('table td strong')?.textContent).toBe('示例')
  })

  it('normalizes and resolves ?resume= URL deep links missing career/ prefix or using job_key', async () => {
    const { normalizeResumeQueryParam, resolveResumeSelection } = await import('../src/web/app.tsx')
    const items = [
      {
        path: 'career/resumes/sample-10842.resume.yml',
        kind: 'draft' as const,
        label: '星海工具 · AI软件产品经理-具身智能',
        sublabel: '2027校招 · 深圳',
        updatedAt: 2,
      },
      {
        path: 'career/applications/20261220-company-2027/resume.yml',
        kind: 'archived' as const,
        label: '云杉 · 数字管理研发工程师',
        sublabel: '20261220-company-2027',
        updatedAt: 1,
      },
    ]

    expect(normalizeResumeQueryParam('resumes/sample-10842.resume.yml')).toBe(
      'career/resumes/sample-10842.resume.yml',
    )
    expect(normalizeResumeQueryParam('./applications/20261220-company-2027/resume.yml')).toBe(
      'career/applications/20261220-company-2027/resume.yml',
    )
    expect(resolveResumeSelection('resumes/sample-10842.resume.yml', items)).toBe(
      'career/resumes/sample-10842.resume.yml',
    )
    expect(resolveResumeSelection('sample-10842.resume.yml', items)).toBe(
      'career/resumes/sample-10842.resume.yml',
    )
    expect(resolveResumeSelection('sample-10842', items)).toBe(
      'career/resumes/sample-10842.resume.yml',
    )
    expect(resolveResumeSelection('20261220-company-2027', items)).toBe(
      'career/applications/20261220-company-2027/resume.yml',
    )
    expect(resolveResumeSelection('', items)).toBe(items[0].path)
  })

  it('registers sidebar.panellist and main workbench page slots and renders CareerMainPage with workspace picker', async () => {
    const registeredSlots: Array<{ meta: { name: string; id?: string; key?: string; label?: () => string }; component: (props: any) => any }> = []
    const mockCtx: ClientContext = {
      slots: {
        inject: (_name, register) => register(),
        register: (meta, component) => {
          registeredSlots.push({ meta, component })
          return () => {}
        },
      },
      remote: {
        commands: { execute: vi.fn() },
        workspaceFiles: { read: vi.fn() },
      },
      sidebarRight: { openResource: vi.fn() },
      sidebarRightTabs: { register: () => () => {} },
      effect: (cb) => {
        cb()
      },
    }

    applyClient(mockCtx)

    const navSlot = registeredSlots.find((s) => s.meta.name === 'sidebar.panellist')
    expect(navSlot).toBeTruthy()
    expect(navSlot?.meta.id).toBe(CAREER_PANEL_ID)
    expect(navSlot?.meta.label?.()).toBe('求职工作台')

    const { container: iconContainer } = render(createElement(CareerNavIcon, { size: 16 }))
    expect(iconContainer.querySelector('svg')).toBeTruthy()

    const mainSlot = registeredSlots.find((s) => s.meta.name === 'main')
    expect(mainSlot).toBeTruthy()
    expect(mainSlot?.meta.key).toBe(CAREER_PANEL_ID)

    const jobsCsv = [
      'job_key,company,batch,role,location,source_url,verified_at,availability,assessment,stage,followed,deadline,follow_up_on,next_action',
      'sample-1,星海工具,2027校招,AI软件产品经理,深圳,,2026-12-21,open,,exploring,true,,,',
    ].join('\n')
    const resumeYaml = `schema:\n  version: "1.0"\ndocument:\n  title: 安克简历\n  language: zh-hans\nbasics:\n  name: 林晓\nsections: []\n`

    const pageCtx: ClientContext = {
      ...mockCtx,
      workspaces: {
        list: {
          getSnapshot: () => ({
            items: [
              {
                workspaceId: 'ws-career',
                path: '/Users/test/my-career',
                title: 'my-career',
                sessionIds: ['s-career'],
                createdAt: '2026-12-01T00:00:00.000Z',
                updatedAt: '2026-12-20T00:00:00.000Z',
              },
              {
                workspaceId: 'ws-other',
                path: '/Users/test/other',
                title: 'other',
                sessionIds: ['s-other'],
                createdAt: '2026-12-01T00:00:00.000Z',
                updatedAt: '2026-12-21T00:00:00.000Z',
              },
            ],
            archivedSessionIds: [],
            pinnedSessionIds: [],
            state: 'idle',
            phase: 'ready',
            error: null,
          }),
          subscribe: () => () => {},
        },
      },
      remote: {
        commands: { execute: vi.fn(async () => ({
          ok: true as const, value: { result: { kind: 'success' as const, text: JSON.stringify({
            jobs: parseCsvObjects(jobsCsv).map(jobFromCsvRow), impacts: [], applications: [], eligible: [], resumeItems: [],
            materials: [{ title: '星海工具 · AI软件产品经理', kind: 'resume', path: 'career/resumes/sample-1.resume.yml', id: 'sample-1' }],
          }) } },
        })) },
        workspaceFiles: {
          read: vi.fn(),
          readBytes: vi.fn(async (sid: string, path: string) => {
            if (sid === 's-career' && path === 'career/jobs/jobs.csv') {
              return { ok: true as const, value: { data: new TextEncoder().encode(jobsCsv), absolutePath: path, version: '1', offset: 0, eof: true } }
            }
            if (sid === 's-career' && path === 'career/resumes/sample-1.resume.yml') {
              return { ok: true as const, value: { data: new TextEncoder().encode(resumeYaml), absolutePath: path, version: '1', offset: 0, eof: true } }
            }
            return { ok: false as const, error: { code: 'ENOENT', message: 'not found' } }
          }),
          list: vi.fn(async (sid: string, path: string) => {
            if (sid === 's-career' && path === 'career') {
              return { ok: true as const, value: { path, entries: [{ name: 'jobs', type: 'directory' as const }], truncated: false } }
            }
            if (sid === 's-career' && path === 'career/resumes') {
              return { ok: true as const, value: { path, entries: [{ name: 'sample-1.resume.yml', type: 'file' as const }], truncated: false } }
            }
            return { ok: false as const, error: { code: 'ENOENT', message: 'not found' } }
          }),
        },
      },
    }

    render(createElement(CareerMainPage, { ctx: pageCtx }))
    await waitFor(() => expect(screen.getByTestId('career-main-page')).toBeTruthy())
    await waitFor(() => expect((screen.getByTestId('career-workspace-select') as HTMLSelectElement).value).toBe('ws-career'))
    await waitFor(() => expect(screen.getByTestId('career-jobs-board')).toBeTruthy())

    fireEvent.click(screen.getByRole('button', { name: '材料' }))
    await waitFor(() => expect(screen.getByTestId('resume-sidebar').textContent).toContain('星海工具 · AI软件产品经理'))
    await waitFor(() => expect(screen.getByTestId('resume-preview')).toBeTruthy())
  })

  it('never accesses undeclared ctx properties under a strict Cordis 4 Proxy', async () => {
    const allowedTopLevel = new Set<string>(['effect', 'get', ...clientInject.map((s) => s.split('.')[0])])
    const backing: Record<string, any> = {
      slots: {
        inject: (_name: string, register: () => () => void) => register(),
        register: () => () => {},
      },
      remote: {
        commands: { execute: vi.fn() },
        workspaceFiles: {
          read: vi.fn().mockResolvedValue({ ok: false, error: { code: 'ENOENT', message: 'not found' } }),
          readBytes: vi.fn().mockResolvedValue({ ok: false, error: { code: 'ENOENT', message: 'not found' } }),
          list: vi.fn().mockResolvedValue({ ok: false, error: { code: 'ENOENT', message: 'not found' } }),
        },
      },
      sidebarRight: { openResource: vi.fn() },
      sidebarRightTabs: { register: () => () => {} },
      documentPreviews: { register: () => () => {} },
      resources: { source: () => ({ getSnapshot: () => ({ status: 'none' }), subscribe: () => () => {} }) },
      workspaces: {
        list: {
          getSnapshot: () => ({
            items: [],
            archivedSessionIds: [],
            pinnedSessionIds: [],
            state: 'idle',
            phase: 'ready',
            error: null,
          }),
          subscribe: () => () => {},
        },
      },
      uiWorkspace: { connectWorkspace: vi.fn(async () => 's1') },
      effect: (cb: () => void) => {
        cb()
      },
    }
    backing.get = (name: string) => backing[name]

    const strictCtx = new Proxy(backing, {
      get(target, prop) {
        if (typeof prop === 'string' && !allowedTopLevel.has(prop)) {
          throw new Error(`cannot get property "${prop}" without inject`)
        }
        return target[prop as string]
      },
    }) as unknown as ClientContext

    expect(() => applyClient(strictCtx)).not.toThrow()
    const adapter = createDshCareerAdapter(strictCtx, 's1')
    expect(() => adapter.watchPath('career/jobs/jobs.csv', () => {})).not.toThrow()
    expect(await adapter.readBytes('career/jobs/jobs.csv')).toBeNull()

    render(createElement(CareerMainPage, { ctx: strictCtx }))
    await waitFor(() => expect(screen.getByTestId('career-main-page')).toBeTruthy())
  })
})
