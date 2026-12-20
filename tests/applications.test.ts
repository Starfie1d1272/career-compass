import { mkdtemp, readdir, readFile, rm, writeFile, mkdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { recordApplication } from '../src/host/applications.ts'
import { readJobs, updateJobStatus, upsertJob } from '../src/host/jobs.ts'

describe('applications archival & idempotency', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'dsh-career-app-'))
  })

  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })

  it('archives cleanly without PDF and marks draft provenance accurately', async () => {
    const created = await upsertJob(root, {
      company: '星河智能',
      batch: '2027秋招',
      role: '模型评测工程师',
      jd_text: '负责构造评测样本集与复现失败案例。',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return
    const key = created.job.job_key

    const resumesDir = join(root, 'career', 'resumes')
    await mkdir(resumesDir, { recursive: true })
    await writeFile(join(resumesDir, `${key}.resume.yml`), 'schema:\n  version: "1.0"\n', 'utf8')

    const res = await recordApplication(root, { job_key: key })
    expect(res.status).toBe('created')
    expect(res.pdf_frozen).toBe(false)
    expect(res.material_source).toBe('workspace_draft')
    expect(res.job_stage).toBe('applied')

    const outcome = await readFile(join(res.application_dir, 'outcome.md'), 'utf8')
    expect(outcome).toContain(`- job_key: ${key}`)
    expect(outcome).toContain('当时草稿')
    expect(outcome).toContain('- pdf_attached: false')
  })

  it('recovers from crash between snapshot move and CSV update without creating duplicate application or downgrading interview', async () => {
    const created = await upsertJob(root, {
      company: '云杉工具',
      batch: '2027秋招',
      role: '应用开发工程师',
      stage: 'exploring',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return
    const key = created.job.job_key

    // First attempt moves snapshot dir atomically, then crashes before index update
    await expect(
      recordApplication(
        root,
        { job_key: key },
        {
          beforeIndexUpdate: () => {
            throw new Error('simulated crash before CSV update')
          },
        },
      ),
    ).rejects.toThrow('simulated crash before CSV update')

    // Confirm index was not updated yet
    expect((await readJobs(root))[0].stage).toBe('exploring')

    // Retry reuses existing snapshot directory and repairs CSV index
    const retry = await recordApplication(root, { job_key: key })
    expect(retry.status).toBe('reused')
    expect(retry.job_stage).toBe('applied')
    expect((await readJobs(root))[0].stage).toBe('applied')

    // Advance to interview, then trigger duplicate mark-applied: must NOT downgrade stage
    await updateJobStatus(root, { job_key: key, stage: 'interview' })
    const dup = await recordApplication(root, { job_key: key })
    expect(dup.status).toBe('reused')
    expect(dup.application_id).toBe(retry.application_id)
    expect(dup.job_stage).toBe('interview')
    expect((await readJobs(root))[0].stage).toBe('interview')

    const dirs = await readdir(join(root, 'career', 'applications'))
    expect(dirs.filter((d) => !d.startsWith('.tmp-'))).toHaveLength(1)
  })

  it('creates a new application_id only when reapply=true', async () => {
    const created = await upsertJob(root, {
      company: '北辰实验室',
      batch: '2027秋招',
      role: '研发工程师',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return
    const key = created.job.job_key

    const first = await recordApplication(root, { job_key: key })
    const second = await recordApplication(root, { job_key: key, reapply: true })

    expect(first.status).toBe('created')
    expect(second.status).toBe('created')
    expect(second.application_id).not.toBe(first.application_id)
  })
})
