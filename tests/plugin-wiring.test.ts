/**
 * @vitest-environment jsdom
 */
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createElement } from 'react'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { apply as applyHost, executeCareerCommand, readJobs, upsertJob } from '../src/host/index.ts'
import { decorateAndSortJobs, JobsTab, ResumePreview, sha256HexClient } from '../src/client/index.ts'
import type { ClientContext, HostContext, SkillProvider } from '../src/types/dsh.ts'

describe('host command wiring, skill provider, and dual-panel client UI', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'dsh-career-wire-'))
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
    expect(listRes.candidates[0].resourceBase?.kind).toBe('directory')

    const skillDef = await provider!.get(listRes.candidates[0], {})
    expect(skillDef?.content).toContain('Career Agent')
  })

  it('executes /career toggle-follow and mark-applied via direct command path without model turn', async () => {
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

  it('sorts board reminders offline: 7-day deadline & due follow-up first, overdue flagged, terminal ignored', () => {
    const rows = decorateAndSortJobs(
      [
        {
          job_key: 'terminal',
          company: 'A',
          batch: '2027',
          role: 'Offer岗',
          location: '',
          source_url: '',
          verified_at: '',
          availability: 'open',
          assessment: '',
          stage: 'offer',
          followed: true,
          deadline: '2026-12-22',
          follow_up_on: '2026-12-20',
          next_action: '',
        },
        {
          job_key: 'overdue',
          company: 'B',
          batch: '2027',
          role: '过期未投',
          location: '',
          source_url: '',
          verified_at: '',
          availability: 'open',
          assessment: '',
          stage: 'exploring',
          followed: false,
          deadline: '2026-12-19',
          follow_up_on: '',
          next_action: '',
        },
        {
          job_key: 'soon',
          company: 'C',
          batch: '2027',
          role: '即将截止',
          location: '',
          source_url: '',
          verified_at: '',
          availability: 'open',
          assessment: '',
          stage: 'preparing',
          followed: false,
          deadline: '2026-12-25',
          follow_up_on: '',
          next_action: '',
        },
        {
          job_key: 'soon', // duplicate job_key should appear once
          company: 'C',
          batch: '2027',
          role: '重复记录',
          location: '',
          source_url: '',
          verified_at: '',
          availability: 'open',
          assessment: '',
          stage: 'preparing',
          followed: false,
          deadline: '2026-12-25',
          follow_up_on: '',
          next_action: '',
        },
        {
          job_key: 'followup',
          company: 'D',
          batch: '2027',
          role: '跟进到期',
          location: '',
          source_url: '',
          verified_at: '',
          availability: 'open',
          assessment: '',
          stage: 'applied',
          followed: false,
          deadline: '',
          follow_up_on: '2026-12-21',
          next_action: '',
        },
      ],
      '2026-12-21',
    )

    expect(rows.map((r) => r.job.job_key)).toEqual(['soon', 'followup', 'overdue', 'terminal'])
    expect(rows[0].badgeLabel).toBe('7天内截止')
    expect(rows[1].badgeLabel).toBe('跟进到期')
    expect(rows[2].badgeLabel).toBe('待复核')
    expect(rows[3].badgeLabel).toBeNull()
  })

  it('JobsTab renders empty state with two quick actions and triggers follow via remote.commands.execute without prompting model', async () => {
    const promptSpy = vi.fn().mockResolvedValue({ ok: true, value: {} })
    const cmdSpy = vi.fn().mockResolvedValue({
      ok: true,
      value: { result: { kind: 'success', text: 'ok' } },
    })

    const emptyCtx: ClientContext = {
      slots: { inject: () => () => {}, register: () => () => {} },
      remote: {
        commands: { execute: cmdSpy },
        session: { prompt: promptSpy },
        workspaceFiles: {
          read: vi.fn().mockResolvedValue({ ok: false, error: { code: 'ENOENT', message: 'not found' } }),
        },
      },
      sidebarRight: { openResource: vi.fn() },
      sidebarRightTabs: { register: () => () => {} },
      effect: () => {},
    }

    render(createElement(JobsTab, { sessionId: 's1', ctx: emptyCtx }))
    await waitFor(() => expect(screen.getByTestId('career-empty-state')).toBeTruthy())
    expect(screen.getByText('聊经历找方向')).toBeTruthy()
    expect(screen.getByText('粘贴 JD 改简历')).toBeTruthy()

    cleanup()

    const csv = [
      'job_key,company,batch,role,location,source_url,verified_at,availability,assessment,stage,followed,deadline,follow_up_on,next_action',
      'job-a,星河智能,2027秋招,评测工程师,深圳,https://example.invalid/a,2026-12-21,open,偏复现失败,exploring,false,2026-12-26,,确认职责',
    ].join('\n')

    const boardCtx: ClientContext = {
      ...emptyCtx,
      remote: {
        commands: { execute: cmdSpy },
        session: { prompt: promptSpy },
        workspaceFiles: {
          read: vi.fn().mockResolvedValue({ ok: true, value: { text: csv } }),
        },
      },
    }

    render(createElement(JobsTab, { sessionId: 's1', ctx: boardCtx }))
    await waitFor(() => expect(screen.getByTestId('career-jobs-board')).toBeTruthy())

    fireEvent.click(screen.getByLabelText('关注岗位'))
    await waitFor(() =>
      expect(cmdSpy).toHaveBeenCalledWith('s1', '/career toggle-follow job-a', []),
    )
    expect(promptSpy).not.toHaveBeenCalled()
  })

  it('ResumePreview renders valid YAML with pointer click & collapsed excluded bar, hides stale hash, and blocks stale preview on parse error', async () => {
    const validYaml = `
schema:
  version: "1.0"
document:
  title: 测试简历
  language: zh-hans
basics:
  name: 林晓
sections:
  - id: projects
    type: projects
    items:
      - name: 观测数据清理
        startDate: "2025-09"
        summary:
          - 整理观测数据并标注异常样本
`
    const hash = await sha256HexClient(validYaml)
    const ev = {
      version: 1,
      resume_sha256: hash,
      generated_at: '2026-12-21T00:00:00.000Z',
      claims: [
        {
          text: '整理观测数据并标注异常样本',
          pointer: '/sections/0/items/0/summary/0',
          sources: [{ id: 'lab-data', quote: '本人整理观测数据并标注异常样本' }],
          verified: true,
        },
      ],
      excluded: [{ text: '误差降低 80%', reason: '缺少基线' }],
      needs_review: [],
    }

    const baseProps = {
      resourceAddress: 'dsh-resource://file/session/s1/career/resumes/job-a.resume.yml',
      addResource: vi.fn(),
      setResources: vi.fn(),
    }

    render(
      createElement(ResumePreview, {
        ...baseProps,
        content: { kind: 'text', text: validYaml, pages: [], eof: true },
        useResource: () => ({ value: { text: JSON.stringify(ev) } }),
      }),
    )

    await waitFor(() => expect(screen.getByText('证据已关联')).toBeTruthy())
    expect(screen.getByTestId('excluded-claims-bar').textContent).toContain('已拦截 1 条无依据陈述')
    expect(screen.queryByText('缺少基线')).toBeNull()

    fireEvent.click(screen.getByText('整理观测数据并标注异常样本'))
    await waitFor(() => expect(screen.getByTestId('evidence-detail-drawer')).toBeTruthy())
    expect(screen.getByText(/本人整理观测数据并标注异常样本/)).toBeTruthy()

    cleanup()

    // Stale evidence hash -> hides mapping
    render(
      createElement(ResumePreview, {
        ...baseProps,
        content: { kind: 'text', text: validYaml, pages: [], eof: true },
        useResource: () => ({
          value: { text: JSON.stringify({ ...ev, resume_sha256: 'deadbeef' }) },
        }),
      }),
    )
    await waitFor(() => expect(screen.getByTestId('evidence-stale-banner')).toBeTruthy())

    cleanup()

    // Broken YAML -> clears preview and shows structured error
    render(
      createElement(ResumePreview, {
        ...baseProps,
        content: { kind: 'text', text: 'schema:\n  version: "2.0"\nbasics: {}', pages: [], eof: true },
        useResource: () => ({ value: { text: JSON.stringify(ev) } }),
      }),
    )
    expect(screen.getByTestId('resume-parse-error')).toBeTruthy()
    expect(screen.queryByText('林晓')).toBeNull()
  })
})
