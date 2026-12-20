import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { readJobs, updateJobStatus, upsertJob } from '../src/host/jobs.ts'

describe('workspace concurrency & conflict detection', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'dsh-career-conc-'))
  })

  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })

  it('serializes concurrent mutations on the same job without losing fields', async () => {
    const created = await upsertJob(root, {
      company: '星河智能',
      batch: '2027秋招',
      role: '模型评测工程师',
      source_url: 'https://careers.example.invalid/jobs/1',
      verified_at: '2026-12-21',
      availability: 'open',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return
    const key = created.job.job_key

    // Fire multiple independent field updates concurrently
    await Promise.all([
      updateJobStatus(root, { job_key: key, followed: true }),
      updateJobStatus(root, { job_key: key, stage: 'preparing' }),
      updateJobStatus(root, { job_key: key, assessment: '贴合数据清理经历' }),
      updateJobStatus(root, { job_key: key, deadline: '2026-12-28' }),
      updateJobStatus(root, { job_key: key, follow_up_on: '2026-12-23' }),
      updateJobStatus(root, { job_key: key, next_action: '定制简历' }),
    ])

    const jobs = await readJobs(root)
    expect(jobs).toHaveLength(1)
    expect(jobs[0].followed).toBe(true)
    expect(jobs[0].stage).toBe('preparing')
    expect(jobs[0].assessment).toBe('贴合数据清理经历')
    expect(jobs[0].deadline).toBe('2026-12-28')
    expect(jobs[0].follow_up_on).toBe('2026-12-23')
    expect(jobs[0].next_action).toBe('定制简历')
  })

  it('detects external edits on the same field instead of overwriting with stale baseline', async () => {
    const created = await upsertJob(root, {
      company: '云杉工具',
      batch: '2027秋招',
      role: '内部工具研发',
      stage: 'exploring',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return
    const key = created.job.job_key

    // External edit moves stage to interview
    await updateJobStatus(root, { job_key: key, stage: 'interview' })

    // Stale caller tries to update stage assuming it was still exploring
    const conflictRes = await updateJobStatus(root, {
      job_key: key,
      stage: 'preparing',
      expected: { stage: 'exploring' },
    })
    expect(conflictRes.status).toBe('conflict')
    if (conflictRes.status === 'conflict') {
      expect(conflictRes.conflicts).toEqual([
        { field: 'stage', expected: 'exploring', actual: 'interview' },
      ])
    }

    const jobs = await readJobs(root)
    expect(jobs[0].stage).toBe('interview')
  })

  it('does not clear application stage when job availability turns closed', async () => {
    const created = await upsertJob(root, {
      company: '南山科技',
      batch: '2027秋招',
      role: 'AI应用工程师',
      stage: 'interview',
      availability: 'open',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return

    await updateJobStatus(root, {
      job_key: created.job.job_key,
      availability: 'closed',
    })

    const jobs = await readJobs(root)
    expect(jobs[0].availability).toBe('closed')
    expect(jobs[0].stage).toBe('interview')
  })
})
