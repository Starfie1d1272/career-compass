import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { readJobs, updateJobStatus, upsertJob } from '../src/core/jobs.ts'

describe('workspace concurrency and status conflicts', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'career-compass-conc-'))
  })

  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })

  it('serializes concurrent mutations on the same workspace without losing fields', async () => {
    const created = await upsertJob(root, {
      company: '星河智能',
      batch: '2027秋招',
      role: '模型评测工程师',
      source_url: 'https://example.invalid/jobs/1',
      stage: 'exploring',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return
    const key = created.job.job_key

    await Promise.all([
      updateJobStatus(root, { job_key: key, followed: true }),
      updateJobStatus(root, { job_key: key, follow_up_on: '2026-12-25' }),
      updateJobStatus(root, { job_key: key, next_action: '确认跨批次志愿规则' }),
      updateJobStatus(root, { job_key: key, assessment: '关注日常复现失败案例' }),
    ])

    const jobs = await readJobs(root)
    expect(jobs).toHaveLength(1)
    expect(jobs[0].followed).toBe(true)
    expect(jobs[0].follow_up_on).toBe('2026-12-25')
    expect(jobs[0].next_action).toBe('确认跨批次志愿规则')
    expect(jobs[0].assessment).toBe('关注日常复现失败案例')
  })

  it('detects stale expected baseline and reports conflict instead of overwriting', async () => {
    const created = await upsertJob(root, {
      company: '云杉工具',
      batch: '2027秋招',
      role: 'AI应用工程师',
      stage: 'exploring',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return
    const key = created.job.job_key

    await updateJobStatus(root, { job_key: key, stage: 'interview' })

    const conflictRes = await updateJobStatus(root, {
      job_key: key,
      stage: 'preparing',
      expected: { stage: 'exploring' },
    })

    expect(conflictRes.status).toBe('conflict')
    if (conflictRes.status === 'conflict') {
      expect(conflictRes.conflicts[0]).toEqual({
        field: 'stage',
        expected: 'exploring',
        actual: 'interview',
      })
    }

    const after = await readJobs(root)
    expect(after[0].stage).toBe('interview')
  })

  it('never clears existing stage when availability flips to closed', async () => {
    const created = await upsertJob(root, {
      company: '北辰实验室',
      batch: '2027春招',
      role: '数据分析师',
      availability: 'open',
      stage: 'interview',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return

    const updated = await updateJobStatus(root, {
      job_key: created.job.job_key,
      availability: 'closed',
    })
    expect(updated.status).toBe('updated')
    const after = await readJobs(root)
    expect(after[0].availability).toBe('closed')
    expect(after[0].stage).toBe('interview')
  })
})
