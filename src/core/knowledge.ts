import { parse, stringify } from 'yaml'
import { atomicWriteFile, careerPaths, localTodayIso, readOptional, requireId, withWorkspaceLock, workspaceFile } from './io.ts'

export const tasks = ['discover_jobs', 'tailor_resume', 'fill_form', 'interview', 'explore'] as const
export type Task = typeof tasks[number]
export type Scope = { task?: Task; job?: string; employment?: 'internship' | 'full_time' }
export interface Pin { id: string; revision: number }
export interface Source { id: string; quote: string }
export const kinds = ['fact', 'assessment', 'preference', 'constraint', 'expression', 'decision'] as const
export const statuses = ['proposed', 'confirmed', 'disputed', 'retracted'] as const
export const authors = ['user', 'record', 'third_party', 'agent'] as const

export interface Knowledge extends Pin {
  kind: typeof kinds[number]
  status: typeof statuses[number]
  author: typeof authors[number]
  text: string
  recorded_at: string
  valid_from?: string
  valid_until?: string
  scope?: Scope
  // A slot groups mutually exclusive choices, e.g. search.cities.
  slot?: string
  cities?: string[]
  reason?: string
  limits?: string[]
  tags?: string[]
  origin?: string
  sources?: Source[]
  supports?: Pin[]
}

export interface Review {
  fingerprint: string
  verdict: 'accurate' | 'rewrite'
  reason?: string
  recorded_at: string
}

export interface Library {
  version: 1
  records: Knowledge[]
  reviews: Review[]
}

export type KnowledgeInput = Omit<Knowledge, 'recorded_at' | 'revision'> & { expected_revision: number }

export const dimensions = ['task', 'job', 'employment'] as const

function scopeKey(scope?: Scope) {
  return dimensions.map(key => scope?.[key] ?? '').join('|')
}

export function matchesScope(record: Knowledge, scope: Scope) {
  return dimensions.every(key => !record.scope?.[key] || record.scope[key] === scope[key])
}

export function day(date: string) {
  if (typeof date !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(date) ||
      !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
    throw new Error(`日期无效 ${date}`)
  }
  return date
}

export function pinned(records: Knowledge[], pin: Pin) {
  return records.find(r => r.id === pin.id && r.revision === pin.revision)
}

export function validateScope(scope: Scope) {
  if (!scope || typeof scope !== 'object' || Array.isArray(scope) ||
    Object.keys(scope).some(key => !dimensions.includes(key as keyof Scope))) throw new Error('未知适用范围')
  if (scope.job !== undefined) requireId(scope.job)
  if (scope.task !== undefined && !tasks.includes(scope.task)) throw new Error('未知任务')
  if (scope.employment !== undefined && !['internship', 'full_time'].includes(scope.employment)) throw new Error('未知工作类型')
}

function validateRecord(record: Knowledge, previous: Knowledge[]) {
  const { id, status, kind, author, scope, slot, cities, valid_from, valid_until, revision } = record
  requireId(id)
  if (!statuses.includes(status) || !kinds.includes(kind) || !authors.includes(author) ||
    typeof record.text !== 'string' || !record.text.trim() || !Number.isFinite(Date.parse(record.recorded_at))) {
    throw new Error(`知识记录无效 ${id}`)
  }
  if (scope !== undefined) validateScope(scope)
  if (slot !== undefined) requireId(slot)
  for (const list of [cities, record.tags, record.limits]) {
    if (list !== undefined && (!Array.isArray(list) || list.some(v => typeof v !== 'string' || !v.trim()))) throw new Error(`列表无效 ${id}`)
  }
  if (cities !== undefined && (kind !== 'constraint' || slot !== 'search.cities' || !cities.length)) throw new Error('城市限制需要 search.cities')
  if (slot === 'search.cities' && !cities?.length) throw new Error('缺少城市范围')
  if (valid_from !== undefined) day(valid_from)
  if (valid_until !== undefined) day(valid_until)
  if (valid_from && valid_until && valid_until < valid_from) throw new Error('有效期倒置')
  const last = previous.findLast(r => r.id === id)
  if (revision !== (last?.revision ?? 0) + 1) throw new Error(`版本冲突 ${id}`)
  if (last && (last.kind !== kind || last.slot !== slot || scopeKey(last.scope) !== scopeKey(scope))) {
    throw new Error(`范围或类型变化，请使用独立标识 ${id}`)
  }
  if (last && (valid_until !== last.valid_until || valid_from !== last.valid_from)) {
    throw new Error('临时限定请新增独立记录')
  }
  if (status === 'confirmed' && (author === 'agent' ||
    (['expression', 'preference', 'assessment', 'constraint', 'decision'].includes(kind) && author !== 'user'))) {
    throw new Error(`缺少本人确认 ${id}`)
  }
  if (last && last.author !== 'agent' && author === 'agent') throw new Error('Agent 推测须使用独立标识')
  if (last && last.status === 'confirmed' && status === 'proposed') throw new Error('候选记录须使用独立标识')
  if (status === 'confirmed' && !record.origin?.trim() && !record.sources?.length && !record.supports?.length) {
    throw new Error(`缺少来源 ${id}`)
  }
  if (kind === 'expression' && status === 'confirmed' && !record.supports?.length) throw new Error('认可表达须固定事实版本')
  if (record.sources !== undefined && !Array.isArray(record.sources) ||
      record.supports !== undefined && !Array.isArray(record.supports)) throw new Error(`引用格式无效 ${id}`)
  for (const src of record.sources ?? []) {
    requireId(src.id)
    if (!src.quote?.trim()) throw new Error(`缺少引文 ${id}`)
  }
  for (const pin of record.supports ?? []) {
    const fact = pinned(previous, pin)
    if (!fact || fact.kind !== 'fact' || fact.id === id) throw new Error(`无效事实引用 ${pin.id}@${pin.revision}`)
    if (status === 'confirmed' && (fact.status !== 'confirmed' || !matchesScope(fact, scope ?? {}))) throw new Error(`事实范围不匹配 ${pin.id}`)
  }
}

export async function readLibrary(root: string): Promise<Library> {
  const raw = await readOptional(await workspaceFile(root, careerPaths(root).knowledgePath))
  if (raw === undefined) return { version: 1, records: [], reviews: [] }
  const library = parse(raw) as Library
  if (library?.version !== 1 || !Array.isArray(library.records) || !Array.isArray(library.reviews ?? [])) throw new Error('知识库格式无效')
  const prior: Knowledge[] = []
  for (const review of library.reviews ?? []) {
    if (!/^[a-f0-9]{64}$/.test(review.fingerprint) || !['accurate', 'rewrite'].includes(review.verdict) ||
        (review.reason !== undefined && typeof review.reason !== 'string')) throw new Error('复核记录无效')
  }
  for (const entry of library.records) {
    validateRecord(entry, prior)
    prior.push(entry)
  }
  return { ...library, reviews: library.reviews ?? [] }
}

// A correction takes effect within the same logical record. An expired latest
// version must never resurrect its predecessor. Separate temporary overrides use
// their own ID with the same slot and a narrower scope.
export function currentVersions(records: Knowledge[], date = localTodayIso(), knownAt?: string) {
  const latest = new Map<string, Knowledge>()
  for (const r of records) {
    if (knownAt && r.recorded_at > knownAt) continue
    if (r.valid_from && r.valid_from > date) continue
    latest.set(r.id, r)
  }
  for (const [id, record] of latest) {
    if (record.valid_until && record.valid_until < date) latest.delete(id)
  }
  return latest
}

function narrower(a: Knowledge, b: Knowledge) {
  if (!matchesScope(b, a.scope ?? {})) return false
  const contained = (a.valid_from ?? '') >= (b.valid_from ?? '') && (a.valid_until ?? '∞') <= (b.valid_until ?? '∞')
  return contained && (scopeKey(a.scope) !== scopeKey(b.scope) ||
    a.valid_from !== b.valid_from || a.valid_until !== b.valid_until)
}

export function resolveKnowledge(records: Knowledge[], scope: Scope, date = localTodayIso(), unavailable?: ReadonlySet<string>) {
  validateScope(scope)
  const relevant = [...currentVersions(records, day(date)).values()].filter(r => matchesScope(r, scope))
  const candidates = relevant.filter(r => r.status === 'confirmed' || r.status === 'disputed')
  const effective = candidates.filter(r => !r.slot || !candidates.some(other =>
    other.slot === r.slot && narrower(other, r)))
  const conflicts = effective.filter(r => r.status === 'disputed' ||
    (r.slot && effective.some(other => other !== r && other.slot === r.slot)))
  const active = new Map(effective.filter(r => !conflicts.includes(r)).map(r => [r.id, r]))
  const stale: Knowledge[] = []
  // References are always to earlier revisions. Iterate in creation order.
  for (const record of records) {
    if (active.get(record.id) !== record) continue
    if (unavailable?.has(`${record.id}@${record.revision}`) ||
        record.supports?.some(pin => active.get(pin.id)?.revision !== pin.revision)) {
      stale.push(record)
      active.delete(record.id)
    }
  }
  return { active, conflicts, stale, candidates: relevant.filter(r => r.status === 'proposed') }
}

export function pinIssues(active: Map<string, Knowledge>, pins: readonly Pin[] = []) {
  return pins.filter(pin => active.get(pin.id)?.revision !== pin.revision)
}

export async function saveLibrary(root: string, library: Library) {
  const path = await workspaceFile(root, careerPaths(root).knowledgePath)
  await atomicWriteFile(path, stringify(library, { lineWidth: 0, aliasDuplicateObjects: false }))
}

export async function reviseKnowledge(root: string, inputs: KnowledgeInput[]) {
  return withWorkspaceLock(root, async () => {
    const library = await readLibrary(root)
    if (!inputs.length) throw new Error('缺少待记录的知识')
    const created: Knowledge[] = []
    for (const { expected_revision, ...body } of inputs) {
      if (!Number.isInteger(expected_revision)) throw new Error('缺少预期版本')
      const entry: Knowledge = { ...body, revision: expected_revision + 1, recorded_at: new Date().toISOString() }
      validateRecord(entry, library.records)
      if (entry.status === 'confirmed') {
        if (entry.supports?.length) {
          const date = entry.valid_from && entry.valid_from > localTodayIso() ? entry.valid_from : localTodayIso()
          const { active } = resolveKnowledge(library.records, entry.scope ?? {}, date)
          if (pinIssues(active, entry.supports).length) throw new Error(`事实已变更 ${entry.id}`)
        }
        for (const source of entry.sources ?? []) {
          const text = await readOptional(await workspaceFile(root, `career/experiences/${source.id}.md`))
          if (!text?.replace(/\s+/g, ' ').includes(source.quote.trim().replace(/\s+/g, ' '))) {
            throw new Error(`引文失配 ${source.id}`)
          }
        }
      }
      library.records.push(entry)
      created.push(entry)
    }
    await saveLibrary(root, library)
    return created
  })
}
