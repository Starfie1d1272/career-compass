/**
 * @vitest-environment jsdom
 */
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createElement } from 'react'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { apply as applyHost, executeCareerCommand, readJobs, upsertJob } from '../src/dsh/host/index.ts'
import {
  apply as applyClient,
  decorateAndSortJobs,
  derivePrimaryAction,
  JobsTab,
  ResumePreview,
  sha256HexClient,
} from '../src/dsh/client/index.ts'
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
        { ...base, job_key: 'offer', availability: 'open', stage: 'offer', deadline: '2026-12-22' },
        { ...base, job_key: 'soon', availability: 'open', stage: 'preparing', deadline: '2026-12-25' },
      ],
      '2026-12-21',
    )
    expect(rows.map((r) => r.job.job_key)).toEqual(['soon', 'offer'])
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

  it('ResumePreview reads raw evidence bytes, warns on drifted quote for drafts, ignores drift for archived snapshots, and uses updated excluded copy', async () => {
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
                value: { data: new TextEncoder().encode('这里是全新的经历内容。'), absolutePath: path, version: '1', offset: 0, eof: true },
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

    // 1. Current draft detects quote drift and shows exact excluded copy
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

    await waitFor(() => expect(screen.getByText('证据已关联')).toBeTruthy())
    expect(screen.getByTestId('excluded-claims-bar').textContent).toContain('因缺少依据未采用（1 条）')
    fireEvent.click(screen.getByText('整理观测数据并标注异常样本'))
    await waitFor(() => expect(screen.getByTestId('evidence-drift-warning')).toBeTruthy())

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

    await waitFor(() => expect(screen.getByText('归档快照（冻结证据）')).toBeTruthy())
    fireEvent.click(screen.getByText('整理观测数据并标注异常样本'))
    await waitFor(() => expect(screen.getByTestId('evidence-detail-drawer')).toBeTruthy())
    expect(screen.queryByTestId('evidence-drift-warning')).toBeNull()
  })
})
