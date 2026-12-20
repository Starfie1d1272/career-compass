import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  importLegacyJobsCsv,
  normalizeJobUrl,
  readJobs,
  upsertJob,
} from '../src/host/jobs.ts'

describe('job identity, URL normalization, verification failures, and legacy CSV import', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'dsh-career-jobs-'))
  })

  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })

  it('preserves hash fragments and identifying query params while stripping tracking params', () => {
    const a = normalizeJobUrl(
      'https://apply.careers.dji.com/campus/143?hideMokaBrand=true&utm_source=x#/job/uuid-1',
    )
    const b = normalizeJobUrl(
      'https://apply.careers.dji.com/campus/143?customBrand=abc#/job/uuid-1',
    )
    const c = normalizeJobUrl(
      'https://apply.careers.dji.com/campus/143#/job/uuid-2',
    )
    expect(a).toBe(b)
    expect(a).not.toBe(c)
  })

  it('returns possible_duplicate for same company/batch/role without reliable ID/URL, and isolates batches', async () => {
    const first = await upsertJob(root, {
      company: '安克创新',
      batch: '2027秋招',
      role: 'AI应用工程师',
    })
    expect(first.status).toBe('created')

    const dup = await upsertJob(root, {
      company: '安克创新',
      batch: '2027秋招',
      role: 'AI应用工程师',
    })
    expect(dup.status).toBe('possible_duplicate')

    const otherBatch = await upsertJob(root, {
      company: '安克创新',
      batch: '2027春招',
      role: 'AI应用工程师',
    })
    expect(otherBatch.status).toBe('created')
    expect((await readJobs(root))).toHaveLength(2)
  })

  it('preserves verified_at and availability on verification_failed without marking closed', async () => {
    const first = await upsertJob(root, {
      company: '星河智能',
      batch: '2027秋招',
      role: '模型评测工程师',
      external_job_id: 'E-100',
      verified_at: '2026-12-10',
      availability: 'open',
      jd_text: '原始 JD 内容',
    })
    expect(first.status).toBe('created')

    const failed = await upsertJob(root, {
      company: '星河智能',
      batch: '2027秋招',
      role: '模型评测工程师',
      external_job_id: 'E-100',
      verification_failed: true,
      failure_note: '需要登录企业招聘系统',
    })
    expect(failed.status).toBe('updated')
    if (failed.status !== 'updated') return

    expect(failed.job.verified_at).toBe('2026-12-10')
    expect(failed.job.availability).toBe('open')
    const dossier = await readFile(failed.dossier_path, 'utf8')
    expect(dossier).toContain('原始 JD 内容')
    expect(dossier).toContain('需要登录企业招聘系统')
  })

  it('imports legacy Chinese CSV idempotently, resolves relative JD, and preserves manual status', async () => {
    const srcDir = join(root, 'legacy')
    await mkdir(join(srcDir, 'jds'), { recursive: true })
    await writeFile(join(srcDir, 'jds', '01.md'), '合成历史 JD 原文内容', 'utf8')

    const csvPath = join(srcDir, '岗位.csv')
    await writeFile(
      csvPath,
      [
        '\uFEFF企业,批次,岗位,职位ID,工作地,岗位链接,历史JD,来源日期,当前状态,核对日期,截止日,投递进度,回执或反馈,跟进日,下一步',
        '星河智能,2027秋招,AI应用工程师,JOB-77,深圳,https://jobs.example.invalid/77,jds/01.md,2026-12-14,企业页显示投递入口,2026-12-14,2026-12-30,已投,暂无回复,2026-12-20,查个人中心',
      ].join('\n'),
      'utf8',
    )

    const r1 = await importLegacyJobsCsv(root, csvPath)
    expect(r1.imported).toBe(1)
    expect(r1.updated).toBe(0)

    const jobsAfter1 = await readJobs(root)
    expect(jobsAfter1[0].stage).toBe('applied')
    expect(jobsAfter1[0].availability).toBe('open')

    // Re-import must NOT duplicate or overwrite manual follow status
    const r2 = await importLegacyJobsCsv(root, csvPath)
    expect(r2.imported).toBe(0)
    expect(r2.updated).toBe(1)
    expect(await readJobs(root)).toHaveLength(1)

    const dossier = await readFile(
      join(root, 'career', 'jobs', 'dossiers', `${jobsAfter1[0].job_key}.md`),
      'utf8',
    )
    expect(dossier).toContain('合成历史 JD 原文内容')
    expect(dossier).toContain('未知')
  })
})
