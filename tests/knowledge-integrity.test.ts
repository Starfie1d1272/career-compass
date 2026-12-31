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
    await reviewImpact(root, { fingerprint: item.fingerprint, verdict: 'accurate', reason: '与数量无关' })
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
    const entries = (await inspectWorkspace(root, true)).materials.filter(m => m.application)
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
