import { stat } from 'node:fs/promises'
import { parse } from 'yaml'
import { enumerateVisibleBullets } from '../resume/pointers.ts'
import { parseResumeYaml } from '../resume/schema.ts'
import { archiveErrors, listArchives } from './archives.ts'
import { metadataDrift, readDescription, type JobDescription } from './dossier.ts'
import { normalizeWhitespace, sha256Hex, type EvidenceFile, type ResolvedEvidenceClaim } from './evidence.ts'
import { listEntries, readOptional, resolveCareerWorkspace, workspaceFile } from './io.ts'
import { readJobs } from './job-store.ts'
import type { JobRecord } from './job-types.ts'
import { readLibrary, resolveKnowledge, type Knowledge, type Library, type Scope } from './knowledge.ts'
import { materialPaths, parsePlan, planDigest, type MaterialPlan } from './materials.ts'
import type { ApplicationSummaryItem } from './application-types.ts'
import { legacyCitiesId, legacyCityConstraint, preferencesPath, profilePath, readOriginals } from './originals.ts'

export interface WorkspaceIssue {
  code: string
  path: string
  detail: string
  severity: 'error' | 'review'
  job_key?: string
}

export interface Material {
  path: string
  kind: 'resume' | 'form'
  id: string
  job?: string
  application?: string
  title: string
  updatedAt: number
  claims: ResolvedEvidenceClaim[]
  order: string[]
  focus?: string[]
  reason?: string
  employment?: Scope['employment']
  source?: string
  mapping?: string
}

export interface Experience {
  id: string
  title: string
  path: string
  tags: string[]
}

export interface Inventory extends Library {
  jobs: JobRecord[]
  descriptions: Record<string, JobDescription>
  applications: ApplicationSummaryItem[]
  experiences: Experience[]
  materials: Material[]
  issues: WorkspaceIssue[]
  originals: { profile?: string; preferences?: string; prior_search_scope?: { text: string; origin: string } }
  legacyConstraint?: Knowledge
}

export function resolveCurrent(data: Inventory, scope: Scope, day?: string) {
  const unavailable = new Set(data.issues.filter(i => i.code === 'source_changed').map(i => i.detail))
  const records = data.legacyConstraint ? [...data.records, data.legacyConstraint] : data.records
  return resolveKnowledge(records, scope, day, unavailable)
}

export async function inspectWorkspace(root: string, { audit = false, allowEmpty = false, discoverOnly = false }: {
  audit?: boolean; allowEmpty?: boolean; discoverOnly?: boolean
} = {}): Promise<Inventory> {
  root = await resolveCareerWorkspace(root, allowEmpty)
  const issues: WorkspaceIssue[] = []
  const report = (code: string, path: string, detail = '', severity: WorkspaceIssue['severity'] = 'error') =>
    issues.push({ code, path, detail, severity })
  const read = async (path: string) => readOptional(await workspaceFile(root, path))
  const names = async (dir: string) => (await listEntries(await workspaceFile(root, dir)))
    .filter(entry => entry.isFile()).map(entry => entry.name)
  const library: Library = await readLibrary(root).catch(error => {
    if (!audit) throw new Error(`无法读取 career/knowledge.yml：${error instanceof Error ? error.message : String(error)}`)
    report('invalid_library', 'career/knowledge.yml', String(error))
    return { version: 1 as const, records: [], reviews: [] }
  })
  const [profile, preferences] = await readOriginals(root)
  const originals: Inventory['originals'] = { ...(profile !== undefined && { profile: profilePath }),
    ...(preferences !== undefined && { preferences: preferencesPath }) }
  let legacyConstraint: Knowledge | undefined
  if (profile && preferences) {
    try {
      const legacy = legacyCityConstraint(profile, preferences)
      const base = library.records.findLast(record => record.slot === 'search.cities' && record.status !== 'proposed' &&
        (record.id === legacyCitiesId || !record.scope?.job && !record.scope?.employment &&
          (!record.scope?.task || record.scope.task === 'discover_jobs') && !record.valid_from && !record.valid_until))
      if (legacy && !base) legacyConstraint = legacy
      else if (legacy && base && (base.status !== 'confirmed' || [...base.cities!].sort().join('|') !== [...legacy.cities!].sort().join('|'))) {
        originals.prior_search_scope = { text: legacy.text, origin: legacy.origin! }
      }
    } catch (error) { report('invalid_profile', profilePath, String(error), 'review') }
  }
  const jobs = await readJobs(root).catch(error => {
    if (!audit) throw new Error(`无法读取 career/jobs/jobs.csv：${error instanceof Error ? error.message : String(error)}`)
    report('invalid_jobs', 'career/jobs/jobs.csv', String(error))
    return []
  })
  const byJob = new Map(jobs.map(j => [j.job_key, j]))
  const descriptions: Record<string, JobDescription> = Object.create(null)
  const dossiers = await names('career/jobs/dossiers')
  for (const name of dossiers) {
    if (name.endsWith('.md') && !byJob.has(name.slice(0, -3))) report('orphan_dossier', `career/jobs/dossiers/${name}`)
  }
  for (const job of jobs) {
    const path = `career/jobs/dossiers/${job.job_key}.md`
    const md = await read(path)
    if (md === undefined) { report('missing_dossier', path); continue }
    for (const { label, old, current } of metadataDrift(job, md)) {
      report('metadata_drift', path, `${label} · ${old} → ${current}`, 'review')
    }
    const jd = readDescription(md)
    if (!jd.text) report('missing_jd', path, '', 'review')
    descriptions[job.job_key] = jd
  }

  const experiences: Experience[] = []
  const experienceText = new Map<string, string>()
  for (const name of await names('career/experiences')) {
    if (!name.endsWith('.md')) continue
    const path = `career/experiences/${name}`
    const md = await read(path) ?? ''
    const header = md.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)
    let meta: { id?: string; title?: string; keywords?: string[] } = {}
    try { if (header) meta = parse(header[1]) ?? {} } catch { report('invalid_frontmatter', path) }
    const id = name.slice(0, -3)
    if (meta.id && meta.id !== id) report('identity_mismatch', path, meta.id)
    experiences.push({ id, path, title: meta.title || md.match(/^# (.+)$/m)?.[1] || id,
      tags: Array.isArray(meta.keywords) ? meta.keywords.map(String) : [] })
    experienceText.set(id, normalizeWhitespace(md))
  }
  const quoteExists = (source: { id: string; quote: string }) =>
    source.quote?.trim() && experienceText.get(source.id)?.includes(normalizeWhitespace(source.quote))
  for (const record of library.records) {
    if (record.scope?.job && !byJob.has(record.scope.job)) report('unknown_job', 'career/knowledge.yml', record.id)
    for (const src of record.sources ?? []) {
      if (!quoteExists(src)) report('source_changed', 'career/knowledge.yml', `${record.id}@${record.revision}`, 'review')
    }
  }

  const materials: Material[] = []
  const add = async (path: string, id: string, kind: Material['kind'], mapping: string | undefined,
    job?: string, application?: string, plan?: MaterialPlan, frozenTitle?: string) => {
    const raw = await read(path)
    if (raw === undefined) { report('missing_output', path); return }
    const hash = sha256Hex(raw)
    const side = mapping && await read(mapping)
    let evidence: EvidenceFile | undefined
    if (side && mapping) {
      try {
        const data = JSON.parse(side) as EvidenceFile
        if (!Array.isArray(data.claims) || !data.claims.every((c: ResolvedEvidenceClaim) => typeof c.text === 'string' && Array.isArray(c.sources)
          && c.sources.every(s => typeof s.id === 'string' && typeof s.quote === 'string')
          && (!c.supports || Array.isArray(c.supports) && c.supports.every(p => p?.id && Number.isInteger(p.revision))))) {
          throw new Error('claims')
        }
        if (data.resume_sha256 !== hash) report('evidence_drift', mapping)
        else evidence = data
      } catch { report('invalid_evidence', mapping) }
    } else if (kind === 'resume' || plan) report('missing_evidence', path, '', application ? 'review' : 'error')
    if (plan?.rendered && (hash !== plan.rendered.output || !side || sha256Hex(side) !== plan.rendered.evidence)) {
      report('edited_output', path)
    }
    const claims = [...(evidence?.claims ?? [])]
    const order: string[] = []
    let title = ''
    if (kind === 'resume') {
      const parsed = parseResumeYaml(raw)
      if (parsed.ok) {
        title = parsed.document.document.title || ''
        const visible = enumerateVisibleBullets(parsed.document)
        for (const bullet of visible) {
          if (bullet.itemName && bullet.sectionId !== 'basics' && !order.includes(bullet.itemName)) order.push(bullet.itemName)
          if (!evidence) claims.push({ text: bullet.text, pointer: bullet.pointer, sources: [], verified: false })
          if (evidence && claims.filter(c => c.pointer === bullet.pointer && c.text === bullet.text).length !== 1) {
            report('unmapped_claim', path, bullet.pointer)
          }
        }
        const positions = new Map(visible.map((b, index) => [b.pointer, index]))
        for (const claim of claims) {
          if (!claim.pointer || !positions.has(claim.pointer)) report('orphan_claim', path, claim.text)
        }
        claims.sort((a, b) => (positions.get(a.pointer!) ?? Infinity) - (positions.get(b.pointer!) ?? Infinity))
      } else {
        report('invalid_resume', path, parsed.issues[0]?.message, application ? 'review' : 'error')
        try { title = parse(raw)?.document?.title ?? '' } catch { /* keep filename */ }
      }
    } else {
      title = raw.match(/^# (.+)$/m)?.[1] || ''
      if (!evidence) {
        raw.split(/\r?\n/).forEach((text, i) => {
          if (text.trim().length > 1 && !text.startsWith('#')) claims.push({
            text, pointer: `/lines/${i + 1}`, sources: [], verified: false,
          })
        })
      }
    }
    if (!application && evidence) {
      for (const claim of claims) {
        if (claim.sources.some(src => !quoteExists(src))) report('quote_changed', path, claim.pointer)
        if (kind === 'resume' && !claim.sources.length) report('missing_source', path, claim.pointer)
        if (!claim.verified) report('unverified', path, claim.pointer, 'review')
      }
    }
    const position = job && byJob.get(job)
    const label = frozenTitle || (position ? `${position.company} · ${position.role}` : title || (kind === 'resume' ? '简历' : '网申'))
    materials.push({
      id, path, kind, title: label, updatedAt: (await stat(await workspaceFile(root, path))).mtimeMs, claims, order,
      ...(job && { job }), ...(application && { application }), ...(mapping && { mapping }),
      ...(plan && { focus: plan.focus, reason: plan.reason, employment: plan.employment, source: materialPaths(id, kind).source }),
    })
  }

  const plans = new Map<string, MaterialPlan>()
  for (const kind of discoverOnly ? [] : ['resume', 'form'] as const) {
    const dir = kind === 'resume' ? 'career/materials' : 'career/forms'
    for (const name of await names(dir)) {
      if (!name.endsWith('.yml')) continue
      const id = name.slice(0, -4)
      const paths = materialPaths(id, kind)
      try {
        const plan = parsePlan(await read(paths.source) ?? '')
        if (plan.job_key && !byJob.has(plan.job_key)) report('unknown_job', paths.source, plan.job_key)
        if (plan.rendered?.source !== planDigest(plan)) report('pending_render', paths.source, '', 'review')
        if (await read(paths.output) === undefined) report('missing_output', paths.output, '', 'review')
        plans.set(paths.output, plan)
      } catch (error) { report('invalid_plan', paths.source, String(error)) }
    }
  }
  for (const dir of discoverOnly ? [] : ['career/resumes', 'career/forms']) {
    const files = await names(dir)
    const mappings = new Set(files.filter(n => n.endsWith('.evidence.json')))
    for (const name of files) {
      const resume = dir === 'career/resumes' && /\.resume\.ya?ml$/.test(name)
      if (!resume && !(name.endsWith('.md') && (dir === 'career/forms' || name === 'online-application-base.md'))) continue
      const path = `${dir}/${name}`
      const id = name.replace(/(?:\.resume\.ya?ml|\.md)$/, '')
      const plan = plans.get(path)
      const job = plan ? plan.job_key : byJob.get(id)?.job_key
      const side = `${id}.evidence.json`
      mappings.delete(side)
      await add(path, id, resume ? 'resume' : 'form', `${dir}/${side}`, job, undefined, plan)
    }
    for (const name of mappings) report('orphan_evidence', `${dir}/${name}`)
  }

  const applications: ApplicationSummaryItem[] = []
  const archives = await listArchives(root, (id, error, job_key) => issues.push({
    code: 'invalid_archive', path: `career/applications/${id}/manifest.yml`, detail: String(error), severity: 'error',
    ...(job_key && byJob.has(job_key) && { job_key }),
  }))
  for (const { summary, manifest, files } of archives) {
    applications.push(summary)
    const { application_id: id, job_key: job } = manifest
    const path = `career/applications/${id}`
    if (!byJob.has(job)) report('unknown_job', path, job)
    if (!files.has('outcome.md')) report('missing_log', path, '', 'review')
    const damaged = new Set(audit ? await archiveErrors(root, manifest) : [])
    if (audit) {
      for (const name of damaged) report('archive_drift', `${path}/${name}`)
      for (const name of files) {
        if (!name.startsWith('.') && !['manifest.yml', 'outcome.md'].includes(name) && !manifest.artifacts.some(a => a.file === name)) {
          report('unlisted_artifact', `${path}/${name}`, '', 'review')
        }
      }
    }
    if (discoverOnly) continue
    for (const artifact of manifest.artifacts) {
      if (artifact.kind === 'resume' || artifact.kind === 'web_form') {
        if (damaged.has(artifact.file)) continue
        const resume = artifact.kind === 'resume'
        const mapping = manifest.artifacts.find(a => a.kind === (resume ? 'evidence' : 'form_evidence') &&
          (a.for_file ? a.for_file === artifact.file : /^(?:resume\.ya?ml|web-form\.md)$/.test(artifact.file)))
        const mapped = mapping && !damaged.has(mapping.file) ? `${path}/${mapping.file}` : undefined
        try {
          await add(`${path}/${artifact.file}`, id, resume ? 'resume' : 'form', mapped, job, id, undefined, manifest.title)
        } catch (error) { report('archive_drift', `${path}/${artifact.file}`, String(error)) }
      }
    }
  }
  for (const job of jobs) {
    const submitted = applications.some(a => a.job_key === job.job_key)
    if (submitted && ['preparing', 'exploring'].includes(job.stage)) report('stage_drift', 'career/jobs/jobs.csv', job.job_key)
    if (!submitted && job.stage === 'applied') report('missing_application', 'career/jobs/jobs.csv', job.job_key)
  }
  materials.sort((a, b) => Number(!!a.application) - Number(!!b.application) || b.updatedAt - a.updatedAt || a.path.localeCompare(b.path))
  for (const material of materials) {
    if (!material.application && material.job) {
      const employment = byJob.get(material.job)?.employment
      if (employment && material.employment && material.employment !== employment) {
        report('employment_conflict', material.source || material.path, material.job)
      }
      material.employment ??= employment
    }
  }
  return { ...library, jobs, descriptions, materials, applications, experiences, issues, originals, legacyConstraint }
}
