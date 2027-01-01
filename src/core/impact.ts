import { claimIssues, normalizeWhitespace, sha256Hex, type ResolvedEvidenceClaim } from './evidence.ts'
import { currentVersions, matchesScope, pinned, readLibrary, saveLibrary,
  type Knowledge, type Pin, type Review, type Scope, type Source } from './knowledge.ts'
import { requireId, resolveCareerWorkspace, withWorkspaceLock } from './io.ts'
import { inspectWorkspace, resolveCurrent, type Inventory, type Material } from './workspace.ts'

export interface Impact {
  id: string
  revision: number
  path: string
  pointer: string
  text: string
  relation: 'direct' | 'possible'
  state: 'review' | 'accurate' | 'rewrite' | 'frozen' | 'current'
  fingerprint: string
  reason?: string
}

export function materialScope(material: Material): Scope {
  const scope: Scope = { task: material.kind === 'resume' ? 'tailor_resume' : 'fill_form' }
  if (material.job) scope.job = material.job
  if (material.employment) scope.employment = material.employment
  return scope
}

function relatedSources(a: Source, b: Source) {
  if (a.id !== b.id) return false
  const x = normalizeWhitespace(a.quote)
  const y = normalizeWhitespace(b.quote)
  return x && y && (x.includes(y) || y.includes(x))
}

function dependencies(records: Knowledge[], claim: ResolvedEvidenceClaim) {
  const queue = [...(claim.supports ?? []), ...(claim.expression ? [claim.expression] : [])]
  const pins = new Map<string, Pin>()
  for (const pin of queue) {
    const key = `${pin.id}@${pin.revision}`
    if (pins.has(key)) continue
    pins.set(key, pin)
    queue.push(...(pinned(records, pin)?.supports ?? []))
  }
  return [...pins.values()]
}

export function impacts(data: Inventory, target?: string): Impact[] {
  if (target && !data.records.some(r => r.id === requireId(target))) throw new Error(`未知记录 ${target}`)
  const results: Impact[] = []
  const latest = currentVersions(data.records)
  const groups = Object.groupBy(data.records, r => r.id)
  const changed = Object.keys(groups).filter(id => {
    const current = latest.get(id)
    return target ? id === target : !current || current.revision > 1 || ['retracted', 'disputed'].includes(current.status)
  })
  const verdicts = new Map(data.reviews.map(r => [r.fingerprint, r]))
  for (const material of data.materials) {
    const scope = materialScope(material)
    const { active } = resolveCurrent(data, scope)
    for (const claim of material.claims) {
      const deps = dependencies(data.records, claim)
      const invalid = claimIssues(claim, data.records, active)
      const ids = target ? [target] : [...new Set([...changed, ...invalid.map(p => p.id)])]
      for (const id of ids) {
        const current = latest.get(id)
        const versions = groups[id] ?? []
        const linked = deps.filter(p => p.id === id)
        const direct = linked.length > 0
        if (!direct) {
          if (current && (current.kind !== 'fact' || !matchesScope(current, scope))) continue
          const sources = versions.flatMap(v => v.sources ?? [])
          const attributed = deps.flatMap(pin => pinned(data.records, pin)?.sources ?? [])
          const sharedQuote = claim.sources.some(s => sources.some(other => relatedSources(s, other))
            && !attributed.some(other => relatedSources(s, other)))
          const mentioned = material.kind === 'form' && versions.some(v =>
            [v.text, ...(v.tags ?? [])].some(token => token.length >= 2 && claim.text.includes(token)))
          if (!sharedQuote && !mentioned) continue
        }
        const revision = current?.revision ?? 0
        const valid = direct && !invalid.some(pin => pin.id === id) && linked.every(pin =>
          active.get(id)?.revision === pin.revision || (current?.kind === 'expression' && active.has(id)))
        if (!target && valid) continue
        const fingerprint = sha256Hex(JSON.stringify([
          material.path, claim.pointer, claim.text, claim.sources, deps, id, revision,
          current?.status, current?.text, scope,
        ]))
        const review = verdicts.get(fingerprint)
        const state = material.application ? 'frozen' : valid ? 'current' : review?.verdict ?? 'review'
        results.push({
          id, revision, path: material.path, pointer: claim.pointer ?? '', text: claim.text, state,
          relation: direct ? 'direct' : 'possible', fingerprint, ...(review && { reason: review.reason }),
        })
      }
    }
  }
  return results
}

export async function reviewImpact(root: string, input: Omit<Review, 'recorded_at'>) {
  if (!['accurate', 'rewrite'].includes(input.verdict)) throw new Error('复核结论无效')
  root = await resolveCareerWorkspace(root)
  return withWorkspaceLock(root, async () => {
    const data = await inspectWorkspace(root)
    const item = impacts(data).find(i => i.fingerprint === input.fingerprint)
    if (!item || item.state === 'frozen') throw new Error('内容已变化或属于冻结材料')
    const library = await readLibrary(root)
    const reason = input.reason?.trim()
    const review: Review = {
      fingerprint: input.fingerprint, verdict: input.verdict, recorded_at: new Date().toISOString(),
      ...(reason && { reason }),
    }
    library.reviews.push(review)
    await saveLibrary(root, library)
    return review
  })
}

export function checkResult(data: Inventory) {
  const drafts = data.materials.filter(m => !m.application && m.kind === 'resume')
  const claims = drafts.flatMap(m => m.claims)
  const review = impacts(data).filter(i => i.state === 'review' || i.state === 'rewrite')
  const counts = {
    jobs: data.jobs.length, experiences: data.experiences.length, applications: data.applications.length,
    drafts: drafts.length, claims: claims.length, citations: claims.reduce((n, c) => n + c.sources.length, 0),
    forms: data.materials.filter(m => !m.application && m.kind === 'form').length,
    revisions: data.records.length, pending: review.length,
  }
  return { ok: !data.issues.some(i => i.severity === 'error'), counts, issues: data.issues, review }
}
