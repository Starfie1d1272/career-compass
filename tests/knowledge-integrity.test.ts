import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { stringify } from 'yaml'
import {
  careerContext, checkResult, impacts, inspectWorkspace, materialCommand, migrate,
  readLibrary, recordApplication, resolveKnowledge, reviewImpact, reviseKnowledge,
  upsertJob, validateResumeAndWriteEvidence, type KnowledgeInput,
} from '../src/core/index.ts'

const source = { id: 'catalogue', quote: '编目七件样本，复查其中三件。' }
const fact: KnowledgeInput = {
  id: 'collection.size', expected_revision: 0, kind: 'fact', author: 'user', text: '样本七件',
  status: 'confirmed', sources: [source],
}
const cities: KnowledgeInput = {
  id: 'region', kind: 'constraint', author: 'user', status: 'confirmed', text: '本期范围',
  origin: '本人陈述', slot: 'search.cities', cities: ['甲城'], expected_revision: 0,
}

describe('workspace revisions, scopes and immutable submissions', () => {
  let root: string
  const file = (name: string) => join(root, 'career', name)
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'compass-integrity-'))
    await mkdir(file('experiences'), { recursive: true })
    await writeFile(file('experiences/catalogue.md'), source.quote)
  })
  afterEach(async () => { await rm(root, { recursive: true, force: true }) })

  it('keeps scoped exceptions local, refuses inference and blocks unresolved conflicts', async () => {
    await upsertJob(root, { job_key: 'local', company: '甲', role: '采编', location: '甲城' })
    await upsertJob(root, { job_key: 'other', company: '乙', role: '采编', location: '乙城（不含甲城）' })
    await reviseKnowledge(root, [cities, { ...cities, id: 'intern', scope: { employment: 'internship' },
      cities: ['乙城'], valid_from: '2026-05-01', valid_until: '2026-05-31' }])
    const search = async (date: string, employment?: 'full_time' | 'internship') => {
      const result = await careerContext(root, { task: 'discover_jobs', date, employment })
      return 'candidates' in result ? result.candidates.map(j => j.job_key) : []
    }
    expect(await search('2026-05-31')).toEqual([])
    expect(await search('2026-05-31', 'internship')).toEqual(['other'])
    expect(await search('2026-05-31', 'full_time')).toEqual(['local'])
    expect(await search('2026-06-01', 'internship')).toEqual(['local'])
    await expect(reviseKnowledge(root, [{ ...cities, expected_revision: 1, scope: { job: 'other' } }])).rejects.toThrow('范围')
    await expect(reviseKnowledge(root, [{ ...cities, id: 'guess', author: 'agent' }])).rejects.toThrow('确认')
    await reviseKnowledge(root, [{ ...cities, id: 'conflict', cities: ['乙城'] }])
    expect(await search('2026-06-01')).toEqual([])
    await reviseKnowledge(root, [{ ...cities, id: 'conflict', status: 'retracted', expected_revision: 1 }])
    expect(await search('2026-06-01')).toEqual(['local'])
  })

  it('takes only the person’s confirmed hard scope from legacy originals, discovers references, and replays migration', async () => {
    await upsertJob(root, { job_key: 'local', company: '甲', role: '采编', location: '甲城' })
    await upsertJob(root, { job_key: 'other', company: '乙', role: '采编', location: '乙城' })
    const profile = 'location_preferences: [甲城, 乙城]\nconstraints: [优先乙城]\n'
    const preferences = '# 偏好\n\n## 已确认\n- 求职城市仅考虑甲城（2026-06-10 本人明确）；保留外地线索。\n\n## 待验证\n- 求职城市仅考虑乙城（2026-06-11 本人确认）\n'
    await writeFile(file('profile.yml'), profile)
    await writeFile(file('preferences.md'), preferences)
    await mkdir(file('reference/interviews'), { recursive: true })
    await writeFile(file('reference/interviews/team.md'), '识别“雾玉访谈”与岗位日常')
    await writeFile(file('reference/interviews/binary.pdf'), Buffer.from('%PDF-1.7\0PDF正文不进入索引'))
    const request = { task: 'discover_jobs', date: '2026-06-12', query: '雾玉访谈 binary' } as const
    const before = await careerContext(root, request)
    if (!('candidates' in before)) throw new Error('Missing discovery')
    expect(before.candidates.map(j => j.job_key)).toEqual(['local'])
    expect(before.constraints).toMatchObject([{ origin: 'career/preferences.md#已确认', cities: ['甲城'], author: 'user' }])
    expect(before.documents?.map(doc => doc.path).sort()).toEqual([
      'career/reference/interviews/binary.pdf', 'career/reference/interviews/team.md',
    ])
    expect(before.sources).toMatchObject({ profile: 'career/profile.yml', preferences: 'career/preferences.md' })
    const tailored = await careerContext(root, { task: 'tailor_resume', job: 'local', query: '雾玉访谈' })
    expect(tailored).toMatchObject({ documents: [{ path: 'career/reference/interviews/team.md' }] })
    expect((await migrate(root)).actions).toEqual([{ action: 'confirmed_search_scope', path: 'career/knowledge.yml' }])
    expect((await readLibrary(root)).records).toEqual([])
    expect((await migrate(root, { apply: true })).applied).toBe(true)
    expect((await migrate(root)).actions).toEqual([])
    expect((await readLibrary(root)).records).toHaveLength(1)
    await reviseKnowledge(root, [{ ...cities, id: 'temporary.other', scope: { job: 'other' }, cities: ['乙城'],
      valid_from: '2026-06-11', valid_until: '2026-06-13' }])
    expect(await careerContext(root, request)).toMatchObject({ candidates: [{ job_key: 'local' }, { job_key: 'other' }] })
    expect(await careerContext(root, { ...request, date: '2026-06-14' })).toMatchObject({ candidates: [{ job_key: 'local' }] })
    expect(await readFile(file('profile.yml'), 'utf8')).toBe(profile)
    expect(await readFile(file('preferences.md'), 'utf8')).toBe(preferences)
    const legacy = (await readLibrary(root)).records[0]
    const { revision, recorded_at: _, ...source } = legacy
    await reviseKnowledge(root, [{ ...source, expected_revision: revision, cities: ['乙城'],
      text: '本人改为乙城', origin: '本人后续明确' }])
    expect(await careerContext(root, request)).toMatchObject({
      candidates: [{ job_key: 'other' }], constraints: [{ text: '本人改为乙城' }],
      sources: { prior_search_scope: { origin: 'career/preferences.md#已确认' } },
    })
  })

  it('keeps healthy opportunities while sending old deadlines and owned archive failures to review', async () => {
    await reviseKnowledge(root, [cities])
    await upsertJob(root, { job_key: 'today', company: '甲', role: '采编', location: '甲城', deadline: '2026-06-12' })
    await upsertJob(root, { job_key: 'old', company: '乙', role: '采编', location: '甲城', deadline: '2026-06-11', availability: 'open' })
    await upsertJob(root, { job_key: 'owned', company: '丙', role: '采编', location: '甲城' })
    await upsertJob(root, { job_key: 'remote', company: '丁', role: '采编', location: '全国远程' })
    for (const id of ['owned', 'unknown']) {
      await mkdir(file(`applications/${id}`))
      await writeFile(file(`applications/${id}/manifest.yml`), 'version: [')
    }
    await writeFile(file('applications/owned/outcome.md'), '- job_key: owned\n')
    const result = await careerContext(root, { task: 'discover_jobs', date: '2026-06-12' })
    if (!('candidates' in result)) throw new Error('Missing discovery')
    expect(result.candidates.map(job => job.job_key)).toEqual(['today'])
    expect(result.recheck).toEqual(expect.arrayContaining([
      expect.objectContaining({ job_key: 'old', reason: 'deadline_passed', availability: 'open' }),
      expect.objectContaining({ job_key: 'owned', reason: 'archive_unverified' }),
      expect.objectContaining({ job_key: 'remote', reason: 'location_review' }),
    ]))
    expect(result.archive_warnings).toEqual(expect.arrayContaining([
      expect.objectContaining({ path: 'career/applications/owned/manifest.yml', job_key: 'owned' }),
      expect.objectContaining({ path: 'career/applications/unknown/manifest.yml' }),
    ]))
    await expect(careerContext(root, { task: 'interview', application: 'owned' })).rejects.toThrow('owned/manifest.yml')
    const library = await readFile(file('knowledge.yml'), 'utf8')
    await writeFile(file('knowledge.yml'), 'version: [')
    await expect(careerContext(root, { task: 'discover_jobs' })).rejects.toThrow('career/knowledge.yml')
    await writeFile(file('knowledge.yml'), library)
    await writeFile(file('jobs/jobs.csv'), 'wrong_header\nbroken')
    await expect(careerContext(root, { task: 'discover_jobs' })).rejects.toThrow('career/jobs/jobs.csv')
  })

  it('replays a migration without rewriting the draft and keeps pinned history distinct', async () => {
    await upsertJob(root, { job_key: 'demo', company: '甲', role: '采编', jd_text: '编目', jd_kind: 'original' })
    const resume = file('resumes/demo.resume.yml')
    const raw = stringify({
      schema: { version: '1.0' }, document: { title: '采编', language: 'zh-hans' },
      basics: { name: '示例', summary: ['编目七件', '检查样本'] }, sections: [],
    })
    await writeFile(resume, raw)
    await reviseKnowledge(root, [fact])
    const linked = { id: fact.id, revision: 1 }
    await validateResumeAndWriteEvidence(root, { job_key: 'demo', claims: [
      { text: '编目七件', sources: [source], supports: [linked] },
      { text: '检查样本', sources: [source] },
    ] })
    const preflight = await migrate(root, { capture_resumes: true })
    expect(preflight.actions).toHaveLength(1)
    expect((await migrate(root, { apply: true, capture_resumes: true })).ok).toBe(true)
    expect((await migrate(root, { capture_resumes: true })).actions).toEqual([])
    expect(await readFile(resume, 'utf8')).toBe(raw)
    await writeFile(file('form.md'), '编目七件')
    const snapshot = await recordApplication(root, { job_key: 'demo',
      web_form_path: 'career/form.md', web_form_state: 'read_back', web_form_coverage: 'partial' })
    await expect(validateResumeAndWriteEvidence(root, {
      job_key: 'demo', resume_path: join(snapshot.application_dir, 'resume.yml'),
    })).rejects.toThrow('路径越界')
    await reviseKnowledge(root, [{ ...fact, expected_revision: 1, text: '原记录的单位需更正' }])
    await expect(reviseKnowledge(root, [{ ...fact, expected_revision: 1 }])).rejects.toThrow('版本冲突')
    const affected = impacts(await inspectWorkspace(root), fact.id)
    expect(affected.filter(i => i.state === 'review').map(i => i.relation)).toEqual(['direct', 'possible'])
    expect(affected.filter(i => i.state === 'frozen')).toHaveLength(2)
    const item = affected.find(i => i.state === 'review' && i.relation === 'possible')!
    expect(await reviewImpact(root, { fingerprint: item.fingerprint, verdict: 'accurate' })).not.toHaveProperty('reason')
    expect((await readLibrary(root)).reviews[0]).not.toHaveProperty('reason')
    expect(checkResult(await inspectWorkspace(root)).review).toHaveLength(1)
    await reviseKnowledge(root, [{ ...fact, expected_revision: 2 }])
    expect(checkResult(await inspectWorkspace(root)).review).toHaveLength(2)
    await expect(materialCommand(root, { id: 'demo', action: 'render', kind: 'resume' })).rejects.toThrow('事实待核')
    expect(await readFile(join(snapshot.application_dir, 'resume.yml'), 'utf8')).toBe(raw)
    expect(await readFile(join(snapshot.application_dir, 'web-form.md'), 'utf8')).toBe('编目七件')
  })

  it('reuses expressions with a pinned dependency and protects hand edits', async () => {
    const expression: KnowledgeInput = {
      ...fact, id: 'collection.line', kind: 'expression', text: '编目了七件样本', supports: [{ id: fact.id, revision: 1 }],
    }
    await reviseKnowledge(root, [fact, expression])
    await mkdir(file('forms'))
    await writeFile(file('forms/base.yml'), stringify({ version: 1, document: { 经历: { use: { id: expression.id, revision: 1 } } } }))
    const input = { action: 'render', id: 'base', kind: 'form' } as const
    await materialCommand(root, input)
    expect(await readFile(file('forms/base.md'), 'utf8')).toContain(expression.text)
    await writeFile(file('forms/base.md'), '手工补充')
    await expect(materialCommand(root, input)).rejects.toThrow('手工改动')
    await reviseKnowledge(root, [{ ...fact, expected_revision: 1, status: 'retracted' }])
    const state = resolveKnowledge((await readLibrary(root)).records, {})
    expect(state.active.size).toBe(0)
    expect(state.stale.map(r => r.id)).toEqual([expression.id])
    expect(await readFile(file('forms/base.md'), 'utf8')).toBe('手工补充')
  })
  it('pairs each supplement with its own evidence and isolates a damaged archive file', async () => {
    await upsertJob(root, { job_key: 'demo', company: '甲', role: '采编', jd_text: '编目' })
    await mkdir(file('forms'))
    const record = async (text: string) => {
      const path = file('forms/demo.yml')
      const prior = await readFile(path, 'utf8').catch(() => '')
      const plan = prior ? prior.replace('编目七件', text)
        : stringify({ version: 1, document: { 项目: { text, sources: [source] } } })
      await writeFile(path, plan)
      await materialCommand(root, { action: 'render', kind: 'form', id: 'demo' })
      return recordApplication(root, { job_key: 'demo', web_form_path: 'career/forms/demo.md',
        web_form_state: 'read_back', web_form_coverage: 'partial' })
    }
    const first = await record('编目七件')
    const second = await record('复查三件')
    const forms = second.artifacts.filter(a => a.kind === 'web_form')
    expect(forms).toHaveLength(2)
    const entries = (await inspectWorkspace(root, { audit: true })).materials.filter(m => m.application)
    expect(entries.map(m => m.claims[0].text).sort()).toEqual(['复查三件', '编目七件'])
    expect(new Set(entries.map(m => m.mapping)).size).toBe(2)
    await writeFile(join(first.application_dir, forms[0].file), '坏数据')
    const result = await careerContext(root, { task: 'interview', application: first.application_id })
    if (!('snapshot' in result)) throw new Error('Missing snapshot')
    expect(result.snapshot.issues.some(i => i.code === 'archive_drift')).toBe(true)
    expect(JSON.stringify(result.snapshot)).not.toContain('坏数据')
    await expect(recordApplication(root, { job_key: 'demo' })).rejects.toThrow('归档附件已变化')
  })

  it('does not let partially overlapping conditions, a stale source, or a guess change the baseline', async () => {
    await upsertJob(root, { job_key: 'local', company: '甲', role: '合同', employment: 'full_time', location: '甲城市' })
    await reviseKnowledge(root, [cities,
      { ...cities, id: 'period', valid_until: '2026-06-30', cities: ['乙城'] },
      { ...cities, id: 'contract', scope: { employment: 'full_time' }, cities: ['甲城'], sources: [source] },
    ])
    const search = async (date: string) => {
      const result = await careerContext(root, { task: 'discover_jobs', date })
      if (!('candidates' in result)) throw new Error('Missing candidates')
      return result
    }
    expect((await search('2026-06-01')).unresolved).toEqual(['period', 'contract'])
    expect((await search('2026-07-01')).candidates).toHaveLength(1)
    await expect(reviseKnowledge(root, [{ ...cities, id: 'period', expected_revision: 1 }])).rejects.toThrow('限定')
    await expect(reviseKnowledge(root, [{ ...cities, expected_revision: 1, author: 'agent', status: 'retracted' }]))
      .rejects.toThrow('推测')
    await writeFile(file('experiences/catalogue.md'), '资料已移除')
    expect((await search('2026-07-01')).unresolved).toEqual(['contract'])
    expect((await search('2026-07-01')).candidates).toHaveLength(0)
  })

  it('preserves extra CSV fields and freezes only the rules and JD of the active batch', async () => {
    const original = { job_key: 'demo', company: '甲', role: '采编', batch: '第一期', verified_at: '2026-06-10' }
    await upsertJob(root, { ...original, rules: '两次', jd_text: '资料采编', jd_kind: 'original' })
    const path = file('jobs/jobs.csv')
    const [header, row] = (await readFile(path, 'utf8')).trimEnd().split('\n')
    await writeFile(path, `${header},备忘\n${row},"甲,乙"\n`)
    await upsertJob(root, { ...original, rules: '一次', deduction: '需要走访', verified_at: '2026-06-12' })
    await upsertJob(root, { ...original, rules: '旧规则', jd_text: '过期描述' })
    const snapshot = await recordApplication(root, { job_key: 'demo' })
    const jd = await readFile(join(snapshot.application_dir, 'jd.md'), 'utf8')
    expect(jd).toContain('一次')
    expect(jd).toContain('资料采编')
    expect(jd).not.toMatch(/过期描述|旧规则|两次|需要走访/)
    await upsertJob(root, { ...original, batch: '第二期', verified_at: '2026-06-13' })
    expect((await inspectWorkspace(root)).descriptions.demo.rules).toBeUndefined()
    expect(await readFile(path, 'utf8')).toContain('"甲,乙"')
    expect(await readFile(join(snapshot.application_dir, 'jd.md'), 'utf8')).toEqual(jd)
  })

})
