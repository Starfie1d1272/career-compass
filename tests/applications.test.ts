import { mkdtemp, readdir, readFile, rm, writeFile, mkdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { listJobApplications, recordApplication } from '../src/core/applications.ts'
import { readJobs, updateJobStatus, upsertJob } from '../src/core/jobs.ts'

describe('applications archival, supplements, and idempotency', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'career-compass-app-'))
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

  it('supports same-application PDF supplement and idempotent feedback append', async () => {
    const created = await upsertJob(root, {
      company: '极光科技',
      batch: '2027秋招',
      role: '研发工程师',
    })
    if (created.status !== 'created') throw new Error('expected created')
    const key = created.job.job_key

    const first = await recordApplication(root, { job_key: key })
    expect(first.status).toBe('created')
    expect(first.pdf_frozen).toBe(false)

    // Stage a PDF inside the workspace and supplement the existing application
    const pdfRel = 'career/resumes/submitted.pdf'
    await mkdir(join(root, 'career', 'resumes'), { recursive: true })
    await writeFile(join(root, pdfRel), Buffer.from('%PDF-1.4 fake pdf bytes'))

    const sup1 = await recordApplication(root, {
      job_key: key,
      pdf_path: pdfRel,
      note: '已收到系统投递回执',
    })
    expect(sup1.status).toBe('reused')
    expect(sup1.application_id).toBe(first.application_id)
    expect(sup1.pdf_frozen).toBe(true)
    expect(sup1.pdf_updated).toBe(true)
    expect(sup1.note_appended).toBe(true)
    expect(sup1.material_source).toBe('actual_submission')

    // Repeat the same note: must be idempotent (not duplicated)
    const sup2 = await recordApplication(root, {
      job_key: key,
      note: '已收到系统投递回执',
    })
    expect(sup2.note_appended).toBe(false)

    const outcome = await readFile(join(first.application_dir, 'outcome.md'), 'utf8')
    expect(outcome).toContain('- pdf_attached: true')
    expect(outcome).toContain('- material_source: 实际提交件')
    expect(outcome.match(/已收到系统投递回执/g)).toHaveLength(1)

    const apps = await listJobApplications(root, key)
    expect(apps).toHaveLength(1)
    expect(apps[0].has_pdf).toBe(true)
  })

  it('recovers from crash between snapshot move and CSV update without duplicate or interview downgrade', async () => {
    const created = await upsertJob(root, {
      company: '云杉工具',
      batch: '2027秋招',
      role: '应用开发工程师',
      stage: 'exploring',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return
    const key = created.job.job_key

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

    expect((await readJobs(root))[0].stage).toBe('exploring')

    const retry = await recordApplication(root, { job_key: key })
    expect(retry.status).toBe('reused')
    expect(retry.job_stage).toBe('applied')
    expect((await readJobs(root))[0].stage).toBe('applied')

    await updateJobStatus(root, { job_key: key, stage: 'interview' })
    const dup = await recordApplication(root, { job_key: key })
    expect(dup.status).toBe('reused')
    expect(dup.application_id).toBe(retry.application_id)
    expect(dup.job_stage).toBe('interview')
    expect((await readJobs(root))[0].stage).toBe('interview')

    const dirs = await readdir(join(root, 'career', 'applications'))
    expect(dirs.filter((d) => !d.startsWith('.tmp-'))).toHaveLength(1)
  })

  it('creates a new application_id on reapply=true and retries idempotently when application_id is given', async () => {
    const created = await upsertJob(root, {
      company: '北辰实验室',
      batch: '2027秋招',
      role: '研发工程师',
    })
    if (created.status !== 'created') throw new Error('expected created')
    const key = created.job.job_key

    const first = await recordApplication(root, { job_key: key })
    const second = await recordApplication(root, {
      job_key: key,
      reapply: true,
      application_id: 'app-reapply-retry-1',
    })
    const secondRetry = await recordApplication(root, {
      job_key: key,
      reapply: true,
      application_id: 'app-reapply-retry-1',
    })

    expect(first.status).toBe('created')
    expect(second.status).toBe('created')
    expect(second.application_id).toBe('app-reapply-retry-1')
    expect(secondRetry.status).toBe('reused')
    expect(secondRetry.application_id).toBe('app-reapply-retry-1')
  })

  it('auto-archives when upsertJob is called with stage=applied', async () => {
    const created = await upsertJob(root, {
      company: '深空算力',
      batch: '2027秋招',
      role: '平台工程师',
      stage: 'applied',
      applied_at: '2026-12-10',
      receipt_note: '官网直投完成',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return
    expect(created.application_id).toBeTruthy()

    const apps = await listJobApplications(root, created.job.job_key)
    expect(apps).toHaveLength(1)
    expect(apps[0].applied_at).toBe('2026-12-10')
    expect(apps[0].latest_note).toContain('官网直投完成')
  })
})
