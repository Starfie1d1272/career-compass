import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parse, stringify } from 'yaml'
import { atomicWriteFile, careerPaths, listEntries, readOptional, requireId, workspaceFile } from './io.ts'
import { sha256Hex } from './evidence.ts'
import { outcomeField, parseOutcomeSummary, type ApplicationManifest, type ArtifactKind } from './application-types.ts'

export const filenames: Record<ArtifactKind, string> = {
  jd: 'jd.md', resume: 'resume.yml', evidence: 'evidence.json', pdf: 'resume.pdf',
  web_form: 'web-form.md', receipt: 'receipt.md', rules: 'rules.md', plan: 'plan.yml',
  form_evidence: 'web-form.evidence.json', form_plan: 'web-form.plan.yml',
}

export async function readArchive(root: string, id: string, onJob?: (key: string | undefined) => void) {
  const dir = await workspaceFile(root, join(careerPaths(root).applicationsDir, requireId(id)))
  const outcome = await readOptional(await workspaceFile(root, join(dir, 'outcome.md'))) ?? ''
  const outcomeJob = outcomeField(outcome, 'job_key') || undefined
  onJob?.(outcomeJob)
  const raw = await readOptional(await workspaceFile(root, join(dir, 'manifest.yml')))
  const files = new Set((await listEntries(dir)).filter(e => e.isFile()).map(e => e.name))
  const legacy = raw === undefined
  let manifest: ApplicationManifest
  if (legacy) {
    const header = parseOutcomeSummary(id, outcome, { has_resume: false, has_evidence: false, has_pdf: false })
    const recordedId = outcomeField(outcome, 'application_id')
    if (recordedId && recordedId !== id) throw new Error(`投递标识冲突 ${id}`)
    manifest = {
      version: 1, job_key: header.job_key ?? '', application_id: id, recorded_at: header.recorded_at,
      applied_at: header.applied_at, confirmation: 'legacy', artifacts: [],
    }
    for (const [key, name] of Object.entries(filenames)) {
      const kind = key as ArtifactKind
      const file = name === 'resume.yml' && !files.has(name) ? 'resume.yaml' : name
      if (!files.has(file)) continue
      const actual = header.material_source === '实际提交件'
      const state = kind === 'pdf' && actual ? 'submitted'
        : kind === 'resume' && header.material_source.startsWith('当时草稿') ? 'draft'
        : ['jd', 'rules', 'evidence', 'plan', 'receipt', 'form_evidence', 'form_plan'].includes(kind) ? 'snapshot' : 'unconfirmed'
      manifest.artifacts.push({
        kind, file, state, sha256: sha256Hex(await readFile(join(dir, file))),
        ...(kind === 'web_form' && { coverage: 'unknown' as const }),
      })
    }
  } else {
    manifest = parse(raw) as ApplicationManifest
    if (manifest?.application_id === id && typeof manifest.job_key === 'string') {
      onJob?.(outcomeJob && outcomeJob !== manifest.job_key ? undefined : manifest.job_key)
    }
    if (manifest?.version !== 1 || manifest.application_id !== id || !Array.isArray(manifest.artifacts)) {
      throw new Error(`投递清单无效 ${id}`)
    }
    requireId(manifest.job_key)
    if (!['user', 'legacy'].includes(manifest.confirmation) || typeof manifest.recorded_at !== 'string' ||
        typeof manifest.applied_at !== 'string') throw new Error(`投递元数据无效 ${id}`)
    const seen = new Set<string>()
    for (const a of manifest.artifacts) {
      requireId(a.file)
      const states = a.kind === 'web_form' ? ['submitted', 'draft', 'unconfirmed', 'read_back']
        : a.kind === 'resume' || a.kind === 'pdf' ? ['submitted', 'draft', 'unconfirmed'] : ['snapshot']
      if (!Object.hasOwn(filenames, a.kind) || !/^[a-f0-9]{64}$/.test(a.sha256) || !states.includes(a.state) ||
          seen.has(a.file) || a.file === 'manifest.yml' || a.file === 'outcome.md') throw new Error(`附件清单无效 ${id}`)
      if (a.for_file) {
        const kind = a.kind.startsWith('form_') ? 'web_form' : 'resume'
        if (!manifest.artifacts.some(target => target.kind === kind && target.file === a.for_file)) {
          throw new Error(`附件关联无效 ${id}`)
        }
      }
      seen.add(a.file)
    }
  }
  const has = (kind: ArtifactKind) => manifest.artifacts.some(a => a.kind === kind && files.has(a.file))
  const summary = parseOutcomeSummary(id, outcome, {
    has_resume: has('resume'), has_evidence: has('evidence'), has_pdf: has('pdf'),
  }, manifest)
  return { dir, legacy, manifest, outcome, summary, files }
}

export async function saveManifest(dir: string, manifest: ApplicationManifest) {
  requireId(manifest.job_key)
  await atomicWriteFile(join(dir, 'manifest.yml'), stringify(manifest, { lineWidth: 0 }))
}

export async function listArchives(root: string, onError?: (id: string, error: unknown, job?: string) => void) {
  const entries = await listEntries(await workspaceFile(root, careerPaths(root).applicationsDir))
  const dirs = entries.filter(e => e.isDirectory() && !e.name.startsWith('.'))
  const archives = await Promise.all(dirs.map(async e => {
    let job: string | undefined
    try { return await readArchive(root, e.name, key => { job = key }) }
    catch (error) {
      if (!onError) throw error
      onError(e.name, error, job)
    }
  }))
  return archives.filter(a => a !== undefined).sort((a, b) =>
    b.manifest.recorded_at.localeCompare(a.manifest.recorded_at) ||
    b.manifest.applied_at.localeCompare(a.manifest.applied_at) ||
    b.manifest.application_id.localeCompare(a.manifest.application_id))
}

export async function listJobApplications(root: string, jobKey: string) {
  return (await listArchives(root, (id, error, job) => {
    if (job === jobKey) throw new Error(`无法读取 career/applications/${id}/manifest.yml：${String(error)}`)
  })).filter(a => a.manifest.job_key === jobKey).map(a => a.summary)
}

export async function getLatestJobApplication(root: string, jobKey: string) {
  return (await listJobApplications(root, jobKey))[0] ?? null
}

export async function archiveErrors(root: string, manifest: ApplicationManifest) {
  const errors: string[] = []
  for (const a of manifest.artifacts) {
    try {
      const path = await workspaceFile(root, join(careerPaths(root).applicationsDir, manifest.application_id, a.file))
      if (sha256Hex(await readFile(path)) !== a.sha256) errors.push(a.file)
    } catch { errors.push(a.file) }
  }
  return errors
}
