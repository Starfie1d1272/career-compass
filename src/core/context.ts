import { DatabaseSync } from 'node:sqlite'
import { jobCities, normalizeCity } from './dossier.ts'
import { inspectWorkspace, resolveCurrent, type Inventory } from './workspace.ts'
import { readOptional, stripUndefinedDeep, workspaceFile } from './io.ts'
import { tasks, type Knowledge, type Scope, type Task } from './knowledge.ts'
import { impacts } from './impact.ts'
import type { Artifact } from './application-types.ts'
import type { JobRecord } from './job-types.ts'

export interface ContextRequest {
  task: Task
  job?: string
  application?: string
  employment?: Scope['employment']
  query?: string
  date?: string
}

function cityMatch(job: JobRecord, rule: Knowledge | undefined) {
  if (!rule?.cities) return true
  const allowed = jobCities(job)
  return rule.cities.some(city => allowed.includes(normalizeCity(city)))
}

export function discovery(data: Inventory, scope: Scope, date?: string) {
  const applied = new Set(data.applications.map(a => a.job_key))
  const eligible: JobRecord[] = []
  const unresolved = new Set<string>()
  const conditional: string[] = []
  const broken = data.issues.some(i => ['invalid_library', 'invalid_archive', 'invalid_jobs'].includes(i.code))
  for (const job of data.jobs) {
    if (broken || applied.has(job.job_key) || !['exploring', 'preparing'].includes(job.stage) || job.availability === 'closed') continue
    if (scope.job && job.job_key !== scope.job) continue
    if (scope.employment && job.employment && scope.employment !== job.employment) continue
    const known = scope.employment ?? job.employment
    // An unclassified job may only be shown unconditionally if both searches agree.
    const options = known ? [known] : ['full_time', 'internship'] as const
    const decisions = options.map(employment => {
      const { active, conflicts, stale } = resolveCurrent(data, { ...scope, employment, job: job.job_key }, date)
      const blocked = [...conflicts, ...stale].filter(c => c.kind === 'constraint')
      if (blocked.length) {
        blocked.forEach(c => unresolved.add(c.id))
        return false
      }
      const rule = [...active.values()].find(r => r.slot === 'search.cities')
      return cityMatch(job, rule)
    })
    if (decisions.every(Boolean)) eligible.push(job)
    else if (decisions.some(Boolean)) conditional.push(job.job_key)
  }
  return { eligible, unresolved: [...unresolved], conditional }
}

// Search only discovers candidate documents. Keep the index ephemeral so a read
// never creates a cache in the user's workspace. Short words and IDs need exact
// substring fallback because trigram tokenization skips them.
async function findExperiences(root: string, data: Inventory, query: string, linked: Set<string>) {
  const hits = new Set<string>()
  const terms = [...new Set(query.toLowerCase().split(/[^\p{L}\p{N}_.-]+/u).filter(Boolean))].slice(0, 24)
  if (terms.length) {
    const db = new DatabaseSync(':memory:')
    try {
      db.exec("CREATE VIRTUAL TABLE docs USING fts5(id UNINDEXED, body, tokenize='trigram')")
      const insert = db.prepare('INSERT INTO docs VALUES(?, ?)')
      for (const doc of data.experiences) {
        const md = await readOptional(await workspaceFile(root, doc.path))
        insert.run(doc.id, `${doc.id} ${md ?? ''}`.toLowerCase())
      }
      const long = terms.filter(t => [...t].length >= 3)
      if (long.length) {
        const rows = db.prepare('SELECT id FROM docs WHERE docs MATCH ? ORDER BY rank').all(long.map(t => `"${t}"`).join(' OR '))
        rows.forEach(row => hits.add(String(row.id)))
      }
      const short = db.prepare('SELECT id FROM docs WHERE instr(body, ?) > 0')
      for (const term of terms.filter(t => [...t].length < 3)) {
        short.all(term).forEach(row => hits.add(String(row.id)))
      }
    } finally { db.close() }
  }
  const docs = new Map(data.experiences.map(d => [d.id, d]))
  return [...new Set([...linked, ...hits])].flatMap(id => {
    const doc = docs.get(id)
    return doc ? [{ ...doc, via: linked.has(id) ? 'citation' : 'search' }] : []
  })
}

export async function careerContext(root: string, input: ContextRequest) {
  if (!tasks.includes(input.task)) throw new Error('未知任务')
  const data = await inspectWorkspace(root, input.task === 'interview')
  if (input.application && input.task !== 'interview') throw new Error('投递标识仅用于面试')
  const application = input.application && data.applications.find(a => a.application_id === input.application)
  if ((input.application || input.task === 'interview') && !application) throw new Error('请选择实际投递记录')
  if (application && input.job && input.job !== application.job_key) throw new Error('投递与岗位不一致')
  const jobId = application ? application.job_key : input.job
  const job = data.jobs.find(j => j.job_key === jobId)
  if (!application && (jobId || ['tailor_resume', 'fill_form'].includes(input.task)) && !job) throw new Error('未知岗位')
  const scope: Scope = { task: input.task }
  if (jobId) scope.job = jobId
  if (!application && job?.employment && input.employment && job.employment !== input.employment) {
    throw new Error('岗位工作类型冲突')
  }
  const employment = input.employment ?? (!application ? job?.employment : undefined)
  if (employment) scope.employment = employment
  const resolved = resolveCurrent(data, scope, input.date)
  const active = [...resolved.active.values()]
  const constraints = active.filter(r => r.kind === 'constraint' || r.kind === 'preference')
  const uncertainty = {
    conflicts: resolved.conflicts.map(r => r.id),
    pending: resolved.candidates.map(r => r.id),
    outdated: resolved.stale.map(r => r.id),
  }
  if (input.task === 'discover_jobs') {
    const { eligible, unresolved, conditional } = discovery(data, scope, input.date)
    return stripUndefinedDeep({
      scope, constraints, ...uncertainty, unresolved, conditional, candidates: eligible.map(j => ({
        job_key: j.job_key, role: j.role, company: j.company, location: j.location, stage: j.stage,
        employment: j.employment, rules: data.descriptions[j.job_key]?.rules,
        verified_at: j.verified_at, deadline: j.deadline, availability: j.availability,
        dossier: `career/jobs/dossiers/${j.job_key}.md`,
      })),
      applications: data.applications.map(a => ({ job_key: a.job_key, application_id: a.application_id, applied_at: a.applied_at })),
      preference_source: 'career/preferences.md',
    })
  }
  const selected = data.materials.filter(m => application ? m.application === application.application_id :
    !m.application && job && m.job === job.job_key)
  const linked = new Set(selected.flatMap(m => m.claims.flatMap(c => c.sources.map(s => s.id))))
  const documents = await findExperiences(root, data, input.query ?? (application ? '' : job?.role ?? ''), linked)
  const ids = new Set(documents.map(d => d.id))
  const matches = (r: Knowledge) => r.scope?.job === jobId && !!jobId ||
    r.sources?.some(s => ids.has(s.id)) ||
    (input.query && [r.id, r.text, ...(r.tags ?? [])].some(v => v.toLowerCase().includes(input.query!.toLowerCase())))
  const relevant = active.filter(r => matches(r))
  const included = new Set(relevant.map(r => r.id))
  const related = active.filter(r => included.has(r.id) || r.supports?.some(p => included.has(p.id)))
  const current = { documents, knowledge: related, ...uncertainty }
  if (application) {
    const issues = data.issues.filter(i => i.path.startsWith(`career/applications/${application.application_id}/`))
    const artifacts: (Artifact & { path: string; text?: string; damaged?: boolean })[] = []
    for (const file of application.artifacts ?? []) {
      const path = `career/applications/${application.application_id}/${file.file}`
      const damaged = issues.some(i => i.path === path && i.code === 'archive_drift')
      const text = !damaged && /\.(md|txt)$/.test(file.file) ? await readOptional(await workspaceFile(root, path)) : undefined
      artifacts.push({ ...file, path, text, ...(damaged && { damaged }) })
    }
    const resumes = selected.filter(m => m.kind === 'resume').map(m => ({
      path: m.path, state: artifacts.find(a => a.path === m.path)?.state, claims: m.claims.map(c => c.text),
    }))
    return stripUndefinedDeep({
      scope, snapshot: { application, artifacts, resumes, issues, claims: resumes.length === 1 ? resumes[0].claims : [] },
      current, later: related.filter(r => application.recorded_at && r.recorded_at > application.recorded_at),
    })
  }
  const review = impacts(data).filter(i => selected.some(m => m.path === i.path) && ['review', 'rewrite'].includes(i.state))
  return stripUndefinedDeep({
    scope, job, jd: job && data.descriptions[job.job_key], constraints, ...current,
    decisions: selected.map(m => ({ path: m.path, source: m.source, order: m.order, focus: m.focus, reason: m.reason })),
    review: review.map(({ id, pointer, path, state, fingerprint }) => ({ id, pointer, path, state, fingerprint })),
    issues: data.issues.filter(i => selected.some(m => i.path === m.path || i.path === m.source)),
    ...(input.task === 'fill_form' && { bases: data.materials.filter(m => m.kind === 'form' && !m.job && !m.application).map(m => m.path) }),
  })
}
