import { mkdtemp, readFile, rm, writeFile, mkdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { importLegacyJobsCsv, normalizeJobUrl, readJobs, upsertJob } from '../src/core/jobs.ts'

describe('jobs matching, URL normalization, verification safety, and idempotent CSV import', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'career-compass-jobs-'))
  })

  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })

  it('preserves SPA hash fragments while stripping tracking params in URL normalization', () => {
    const a =
      'https://apply.example.invalid/campus#/job/093114fd-38fa-497b?utm_source=x&customBrand=foo'
    const b =
      'https://apply.example.invalid/campus#/job/093114fd-38fa-497b?spread=ABC'
    const c =
      'https://apply.example.invalid/campus#/job/OTHER-UUID-999'

    expect(normalizeJobUrl(a)).toBe(normalizeJobUrl(b))
    expect(normalizeJobUrl(a)).not.toBe(normalizeJobUrl(c))
    expect(normalizeJobUrl(a)).toContain('#/job/093114fd-38fa-497b')
  })

  it('returns possible_duplicate for same (company, batch, role) without reliable ID or URL match', async () => {
    const first = await upsertJob(root, {
      company: '影石',
      batch: '2027校招',
      role: '产品经理',
      location: '深圳',
    })
    expect(first.status).toBe('created')

    const second = await upsertJob(root, {
      company: '影石',
      batch: '2027校招',
      role: '产品经理',
      location: '深圳',
    })
    expect(second.status).toBe('possible_duplicate')

    const third = await upsertJob(root, {
      company: '影石',
      batch: '2027春招',
      role: '产品经理',
      location: '深圳',
    })
    expect(third.status).toBe('created')
  })

  it('never overwrites verified_at or flips availability to closed on failed verification', async () => {
    const created = await upsertJob(root, {
      company: '星河智能',
      batch: '2027秋招',
      role: '评测工程师',
      external_job_id: 'JOB-101',
      verified_at: '2026-12-01',
      availability: 'open',
      jd_text: '原始 JD 正文内容。',
    })
    expect(created.status).toBe('created')
    if (created.status !== 'created') return

    const failed = await upsertJob(root, {
      company: '星河智能',
      batch: '2027秋招',
      role: '评测工程师',
      external_job_id: 'JOB-101',
      verification_failed: true,
      failure_note: '页面需登录验证',
    })
    expect(failed.status).toBe('updated')
    if (failed.status !== 'updated') return

    expect(failed.job.verified_at).toBe('2026-12-01')
    expect(failed.job.availability).toBe('open')

    const dossier = await readFile(failed.dossier_path, 'utf8')
    expect(dossier).toContain('原始 JD 正文内容。')
    expect(dossier).toContain('页面需登录验证')
  })

  it('imports Chinese CSV idempotently, preserves department/channel/applied_at, and merges sibling 批次.csv rules', async () => {
    const extDir = join(root, 'external-legacy')
    await mkdir(join(extDir, 'jd'), { recursive: true })
    await writeFile(join(extDir, 'jd', 'sample.md'), '历史采集的 JD 原文内容。', 'utf8')

    const batchCsv = [
      '企业,届别,招聘类型,开放状态,开始日,截止日,往年参考,志愿及跨批次规则,官方来源,核对日期,复查日,下一步',
      '星河智能,2027,秋招及补录,开放中,2026-09-01,2026-12-31,,最多投递 2 个志愿,https://example.invalid/rules,2026-12-14,2026-12-20,跟进',
    ].join('\n')
    await writeFile(join(extDir, '批次.csv'), batchCsv, 'utf8')

    const csvPath = join(extDir, '岗位.csv')
    const csvContent = [
      '\uFEFF企业,批次,部门或团队,岗位,职位ID,工作地,毕业及专业要求,到岗与出勤,转正条件,匹配点与缺口,岗位链接,历史JD,来源日期,当前状态,核对日期,截止日,行动分组,首选投递方式,团队公开邮箱或内推入口,渠道出处,标题附件及投递顺序,简历与作品,投递日期,投递进度,回执或反馈,跟进日,下一步',
      '星河智能,2027校招,AI 平台团队,AI应用工程师,7670845,深圳,本科,,可转正,贴合真实流程,https://example.invalid/jobs/7670845,jd/sample.md,2026-12-14,企业页显示投递入口,2026-12-14,2026-12-30,待核实,企业招聘页,hr@example.invalid,官网校招页,,,2026-12-15,已投,暂无后续,2026-12-20,查进度',
    ].join('\n')
    await writeFile(csvPath, csvContent, 'utf8')

    const first = await importLegacyJobsCsv(root, csvPath)
    expect(first.imported).toBe(1)
    expect(first.batch_rules_merged).toBe(1)

    const jobsAfterFirst = await readJobs(root)
    expect(jobsAfterFirst).toHaveLength(1)
    const jobKey = jobsAfterFirst[0].job_key
    const dossierPath = join(root, 'career', 'jobs', 'dossiers', `${jobKey}.md`)
    const dossierFirst = await readFile(dossierPath, 'utf8')
    expect(dossierFirst).toContain('部门/团队: AI 平台团队')
    expect(dossierFirst).toContain('渠道出处: 官网校招页')
    expect(dossierFirst).toContain('邮箱/内推入口: hr@example.invalid')
    expect(dossierFirst).toContain('投递日期: 2026-12-15')
    expect(dossierFirst).toContain('最多投递 2 个志愿')
    expect(dossierFirst).toContain('历史采集的 JD 原文内容。')
    expect(dossierFirst).toContain('暂无后续')

    // Second import of identical CSV must be strictly idempotent
    const second = await importLegacyJobsCsv(root, csvPath)
    expect(second.imported).toBe(0)
    expect(second.updated).toBe(1)

    const dossierSecond = await readFile(dossierPath, 'utf8')
    expect(dossierSecond.match(/历史采集的 JD 原文内容。/g)).toHaveLength(1)
    expect(dossierSecond.match(/暂无后续/g)).toHaveLength(1)
    expect(dossierSecond.match(/最多投递 2 个志愿/g)).toHaveLength(1)
  })
})
