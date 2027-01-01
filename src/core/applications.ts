import { mkdir, readFile, rm } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { basename, dirname, extname, join } from 'node:path'
import {
  atomicMoveDir, atomicWriteFile, ensureCareerWorkspace, exists, readOptional, requireId,
  withWorkspaceLock, workspaceFile,
} from './io.ts'
import { STAGE_RANK, type JobStage } from './job-types.ts'
import { readJobs, writeJobsUnlocked } from './job-store.ts'
import { parsePlan, planDigest } from './materials.ts'
import { snapshotDescription } from './dossier.ts'
import { deriveEvidencePath, sha256Hex } from './evidence.ts'
import { archiveErrors, filenames, getLatestJobApplication, readArchive, saveManifest } from './archives.ts'
import type { ApplicationManifest, Artifact, ArtifactKind, ArtifactState } from './application-types.ts'

export { parseOutcomeSummary, type ApplicationSummaryItem } from './application-types.ts'
export { listJobApplications, getLatestJobApplication } from './archives.ts'

export interface ApplicationHooks {
  readonly beforeIndexUpdate?: (applicationId: string) => void | Promise<void>
}

export interface RecordApplicationInput {
  job_key: string
  application_id?: string
  applied_at?: string
  resume_path?: string
  pdf_path?: string
  is_submitted_artifact?: boolean
  pdf_state?: 'submitted' | 'draft' | 'unconfirmed'
  web_form_path?: string
  web_form_state?: 'draft' | 'read_back' | 'submitted' | 'unconfirmed'
  web_form_coverage?: 'partial' | 'complete' | 'unknown'
  receipt_path?: string
  rules_path?: string
  channel?: string
  cities?: string[]
  note?: string
  reapply?: boolean
}

export interface RecordApplicationResult {
  status: 'created' | 'reused'
  application_id: string
  application_dir: string
  job_stage: JobStage
  material_source: 'actual_submission' | 'workspace_draft' | 'no_resume' | 'unconfirmed'
  evidence_frozen: boolean
  pdf_frozen: boolean
  pdf_updated?: boolean
  note_appended?: boolean
  artifacts: Artifact[]
}

function addNote(outcome: string, text?: string) {
  const note = text?.trim().replace(/[\r\n]+/g, ' ')
  if (!note || outcome.split(/\r?\n/).some(line => line.endsWith(`] ${note}`))) return outcome
  return `${outcome.trimEnd()}\n- [${new Date().toISOString()}] ${note}\n`
}

async function collectArtifacts(root: string, input: RecordApplicationInput, first: boolean) {
  const key = input.job_key
  const files: { kind: ArtifactKind; bytes: Buffer; state: ArtifactState; extension?: string; forKind?: 'resume' | 'web_form' }[] = []
  const read = async (path: string) => readFile(await workspaceFile(root, path))
  async function collectMaterial(path: string, kind: 'resume' | 'web_form', state: ArtifactState) {
    const bytes = await read(path)
    files.push({ kind, bytes, state })
    const resume = kind === 'resume'
    const digest = sha256Hex(bytes)
    const stem = basename(path).replace(resume ? /\.resume\.ya?ml$/ : /\.md$/, '')
    const mapping = resume ? deriveEvidencePath(path) : join(dirname(path), `${stem}.evidence.json`)
    const evidence = await readOptional(await workspaceFile(root, mapping))
    if (evidence) {
      let matching = false
      try { matching = JSON.parse(evidence).resume_sha256 === digest } catch { /* unrelated or invalid */ }
      if (matching) files.push({
        kind: resume ? 'evidence' : 'form_evidence', bytes: Buffer.from(evidence), state: 'snapshot', forKind: kind,
      })
    }
    const raw = await readOptional(await workspaceFile(root, `career/${resume ? 'materials' : 'forms'}/${stem}.yml`))
    if (raw) {
      let plan
      try { plan = parsePlan(raw) } catch { return }
      if (plan.rendered?.output === digest && plan.rendered.source === planDigest(plan)) {
        files.push({ kind: resume ? 'plan' : 'form_plan', bytes: Buffer.from(raw), state: 'snapshot', forKind: kind })
      }
    }
  }
  const path = input.resume_path || `career/resumes/${key}.resume.yml`
  if (input.is_submitted_artifact && !input.resume_path) throw new Error('缺少实际提交件路径')
  if ((first || input.resume_path) && (input.resume_path || await exists(await workspaceFile(root, path)))) {
    await collectMaterial(path, 'resume', input.is_submitted_artifact ? 'submitted' : 'draft')
  }
  if (input.pdf_path) {
    files.push({ kind: 'pdf', bytes: await read(input.pdf_path), state: input.pdf_state ?? 'unconfirmed' })
  }
  if (input.web_form_path) {
    await collectMaterial(input.web_form_path, 'web_form', input.web_form_state ?? 'unconfirmed')
  }
  if (input.receipt_path) {
    const extension = extname(input.receipt_path).toLowerCase()
    if (!/^\.(?:pdf|png|jpe?g|webp|md|txt)$/.test(extension)) throw new Error('回执文件类型无效')
    files.push({ kind: 'receipt', bytes: await read(input.receipt_path), state: 'snapshot', extension })
  }
  if (input.rules_path) files.push({ kind: 'rules', bytes: await read(input.rules_path), state: 'snapshot' })
  return files
}

export async function recordApplicationUnlocked(
  root: string, input: RecordApplicationInput, hooks?: ApplicationHooks,
): Promise<RecordApplicationResult> {
  const key = requireId(input.job_key)
  const paths = await ensureCareerWorkspace(root)
  const jobs = await readJobs(root)
  const job = jobs.find(j => j.job_key === key)
  if (!job) throw new Error(`未知岗位 ${key}`)
  const provided = input.application_id === undefined ? undefined : requireId(input.application_id)
  const latest = !provided && !input.reapply ? await getLatestJobApplication(root, key) : null
  const id = provided ?? latest?.application_id ?? `app-${randomUUID()}`
  const dir = await workspaceFile(root, join(paths.applicationsDir, id))
  const prior = await exists(dir) ? await readArchive(root, id) : undefined
  if (prior && prior.manifest.job_key !== key) throw new Error(`投递与岗位不一致 ${id}`)
  if (prior && (await archiveErrors(root, prior.manifest)).length) throw new Error(`归档附件已变化 ${id}`)
  const now = new Date().toISOString()
  const manifest: ApplicationManifest = prior?.manifest ?? {
    version: 1, job_key: key, application_id: id, recorded_at: now, applied_at: input.applied_at?.trim() ?? '',
    confirmation: 'user', title: `${job.company} · ${job.role}`,
    ...(input.channel && { channel: input.channel }), ...(input.cities && { cities: input.cities }),
    artifacts: [],
  }
  const originalManifest = JSON.stringify(manifest)
  if (input.channel && manifest.channel && input.channel !== manifest.channel) throw new Error('投递渠道冲突')
  if (input.cities && manifest.cities && JSON.stringify(input.cities) !== JSON.stringify(manifest.cities)) {
    throw new Error('投递城市冲突')
  }
  if (input.channel) manifest.channel = input.channel
  if (input.cities) manifest.cities = input.cities
  if (input.applied_at && !manifest.applied_at) manifest.applied_at = input.applied_at.trim()
  if (input.applied_at && manifest.applied_at !== input.applied_at.trim()) throw new Error('投递日期冲突')
  const files = await collectArtifacts(root, input, !prior)
  if (!prior) {
    const md = await readOptional(await workspaceFile(root, join(paths.dossiersDir, `${key}.md`)))
    if (md) files.push({ kind: 'jd', state: 'snapshot', bytes: Buffer.from(snapshotDescription(job, md)) })
  }
  const dest = prior ? dir : join(paths.applicationsDir, `.tmp-${randomUUID()}`)
  if (!prior) await mkdir(dest)
  let pdfUpdated = false
  let noteAppended = false
  let material: RecordApplicationResult['material_source'] = 'no_resume'
  const has = (kind: ArtifactKind) => manifest.artifacts.some(a => a.kind === kind)
  try {
    const names = new Map<ArtifactKind, string>()
    for (const { kind, state, bytes, extension, forKind } of files) {
      const sha256 = sha256Hex(bytes)
      const coverage = kind === 'web_form' ? input.web_form_coverage ?? 'unknown' : undefined
      const parent = forKind && names.get(forKind)
      const duplicate = manifest.artifacts.find(a => a.kind === kind && a.sha256 === sha256 &&
        a.state === state && a.coverage === coverage && a.for_file === parent)
      if (duplicate) {
        names.set(kind, duplicate.file)
        continue
      }
      const name = extension ? `receipt${extension}` : filenames[kind]
      const ext = extname(name)
      const file = has(kind) ? `${name.slice(0, -ext.length)}-${manifest.artifacts.length + 1}-${sha256.slice(0, 12)}${ext}` : name
      const target = await workspaceFile(root, join(dest, file))
      if (await exists(target)) {
        if (sha256Hex(await readFile(target)) !== sha256) throw new Error(`附件已存在 ${file}`)
      } else await atomicWriteFile(target, bytes)
      names.set(kind, file)
      manifest.artifacts.push({
        kind, file, state, sha256, recorded_at: now,
        ...(coverage && { coverage }), ...(parent && { for_file: parent }),
      })
      if (kind === 'pdf') pdfUpdated = true
    }
    const copies = manifest.artifacts.filter(a => ['resume', 'pdf'].includes(a.kind))
    if (copies.some(a => a.state === 'submitted')) material = 'actual_submission'
    else if (copies.some(a => a.state === 'draft')) material = 'workspace_draft'
    else if (copies.length) material = 'unconfirmed'
    const original = prior?.outcome ?? `# 投递记录 · ${id}\n\n## 跟进与反馈日志\n`
    const next = addNote(original, input.note)
    noteAppended = next !== original
    if (!prior || prior.legacy || JSON.stringify(manifest) !== originalManifest) await saveManifest(dest, manifest)
    if (!prior || noteAppended) await atomicWriteFile(join(dest, 'outcome.md'), next)
    if (!prior) await atomicMoveDir(dest, dir)
  } catch (error) {
    if (!prior) await rm(dest, { recursive: true, force: true })
    throw error
  }
  await hooks?.beforeIndexUpdate?.(id)
  if (STAGE_RANK[job.stage] < STAGE_RANK.applied) {
    job.stage = 'applied'
    await writeJobsUnlocked(root, jobs)
  }
  return {
    status: prior ? 'reused' : 'created', application_id: id, application_dir: dir, job_stage: job.stage,
    material_source: material, evidence_frozen: has('evidence'), pdf_frozen: has('pdf'),
    pdf_updated: pdfUpdated, note_appended: noteAppended, artifacts: manifest.artifacts,
  }
}

export async function recordApplication(root: string, input: RecordApplicationInput, hooks?: ApplicationHooks) {
  return withWorkspaceLock(root, () => recordApplicationUnlocked(root, input, hooks))
}

export async function appendApplicationOutcome(root: string, id: string, entry: string) {
  return withWorkspaceLock(root, async () => {
    const { dir, outcome, manifest } = await readArchive(root, id)
    if (!manifest.job_key) throw new Error(`未知投递 ${id}`)
    const path = join(dir, 'outcome.md')
    const next = addNote(outcome, entry)
    if (next !== outcome) await atomicWriteFile(path, next)
    return path
  })
}
