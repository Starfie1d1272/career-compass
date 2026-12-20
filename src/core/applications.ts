import { copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { randomBytes } from 'node:crypto'
import { join } from 'node:path'
import {
  atomicMoveDir,
  atomicWriteFile,
  careerPaths,
  ensureCareerWorkspace,
  exists,
  resolveWithinWorkspace,
  stripUndefinedDeep,
  withWorkspaceLock,
} from './io.ts'
import { STAGE_RANK, jobFromCsvRow, jobToCsvRow, type JobRecord, type JobStage } from './job-types.ts'
import { JOBS_CSV_HEADERS, parseCsvObjects, serializeCsvObjects } from './csv.ts'
import { deriveEvidencePath, sha256Hex, type EvidenceFile } from './evidence.ts'
import { parseOutcomeSummary, type ApplicationSummaryItem } from './application-types.ts'

export { parseOutcomeSummary, type ApplicationSummaryItem }

export interface ApplicationHooks {
  /** Deterministic test hook for crash injection between atomic dir move and CSV update. */
  readonly beforeIndexUpdate?: (applicationId: string) => void | Promise<void>
}

export interface RecordApplicationInput {
  readonly job_key: string
  readonly application_id?: string
  readonly applied_at?: string
  readonly resume_path?: string
  readonly pdf_path?: string
  readonly is_submitted_artifact?: boolean
  readonly note?: string
  /** Set true ONLY when the user explicitly states they applied again to the same job. */
  readonly reapply?: boolean
}

export interface RecordApplicationResult {
  readonly status: 'created' | 'reused'
  readonly application_id: string
  readonly application_dir: string
  readonly job_stage: JobStage
  readonly material_source: 'actual_submission' | 'workspace_draft' | 'no_resume'
  readonly evidence_frozen: boolean
  readonly pdf_frozen: boolean
  readonly pdf_updated?: boolean
  readonly note_appended?: boolean
}

function mintApplicationId(jobKey: string): string {
  const stamp = new Date().toISOString().replace(/[-:T.Z]/g, '').slice(0, 14)
  const suffix = randomBytes(2).toString('hex')
  const prefix = jobKey.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 20) || 'job'
  return `app-${prefix}-${stamp}-${suffix}`
}

async function readJobsLocal(workspaceRoot: string): Promise<JobRecord[]> {
  const { jobsCsvPath } = careerPaths(workspaceRoot)
  if (!(await exists(jobsCsvPath))) return []
  const raw = await readFile(jobsCsvPath, 'utf8')
  return parseCsvObjects(raw).map(jobFromCsvRow).filter((j) => j.job_key.length > 0)
}

async function writeJobsLocal(workspaceRoot: string, jobs: readonly JobRecord[]): Promise<void> {
  const { jobsCsvPath } = careerPaths(workspaceRoot)
  const csv = serializeCsvObjects(JOBS_CSV_HEADERS, jobs.map(jobToCsvRow))
  await atomicWriteFile(jobsCsvPath, csv)
}

async function ensureJobStageAtLeastApplied(
  workspaceRoot: string,
  jobKey: string,
): Promise<JobStage> {
  const jobs = await readJobsLocal(workspaceRoot)
  const idx = jobs.findIndex((j) => j.job_key === jobKey)
  if (idx < 0) return 'applied'
  const current = jobs[idx]
  if (STAGE_RANK[current.stage] < STAGE_RANK.applied) {
    jobs[idx] = { ...current, stage: 'applied' }
    await writeJobsLocal(workspaceRoot, jobs)
    return 'applied'
  }
  return current.stage
}

async function findExistingApplicationId(
  workspaceRoot: string,
  jobKey: string,
): Promise<string | undefined> {
  const { applicationsDir } = careerPaths(workspaceRoot)
  if (!(await exists(applicationsDir))) return undefined
  const entries = await readdir(applicationsDir, { withFileTypes: true })
  const matches: string[] = []
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith('.tmp-')) continue
    const outcomePath = join(applicationsDir, entry.name, 'outcome.md')
    if (!(await exists(outcomePath))) continue
    const text = await readFile(outcomePath, 'utf8')
    if (text.includes(`- job_key: ${jobKey}`)) {
      matches.push(entry.name)
    }
  }
  matches.sort()
  return matches[matches.length - 1]
}

export async function listJobApplications(
  workspaceRoot: string,
  jobKey: string,
): Promise<ApplicationSummaryItem[]> {
  const { applicationsDir } = careerPaths(workspaceRoot)
  if (!(await exists(applicationsDir))) return []
  const entries = await readdir(applicationsDir, { withFileTypes: true })
  const items: ApplicationSummaryItem[] = []
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith('.tmp-')) continue
    const appDir = join(applicationsDir, entry.name)
    const outcomePath = join(appDir, 'outcome.md')
    if (!(await exists(outcomePath))) continue
    const text = await readFile(outcomePath, 'utf8')
    if (!text.includes(`- job_key: ${jobKey}`)) continue
    const [has_resume, has_evidence, has_pdf] = await Promise.all([
      exists(join(appDir, 'resume.yml')),
      exists(join(appDir, 'evidence.json')),
      exists(join(appDir, 'resume.pdf')),
    ])
    items.push(parseOutcomeSummary(entry.name, text, { has_resume, has_evidence, has_pdf }))
  }
  items.sort((a, b) => b.application_id.localeCompare(a.application_id))
  return stripUndefinedDeep(items)
}

export async function getLatestJobApplication(
  workspaceRoot: string,
  jobKey: string,
): Promise<ApplicationSummaryItem | null> {
  const list = await listJobApplications(workspaceRoot, jobKey)
  return list[0] ?? null
}

function updateOutcomeHeader(
  outcomeText: string,
  updates: { pdfAttached?: boolean; materialLabel?: string; appliedAt?: string },
): string {
  let next = outcomeText
  if (updates.pdfAttached !== undefined) {
    if (/^- pdf_attached:/m.test(next)) {
      next = next.replace(/^- pdf_attached:.*$/m, `- pdf_attached: ${updates.pdfAttached ? 'true' : 'false'}`)
    }
  }
  if (updates.materialLabel !== undefined) {
    if (/^- material_source:/m.test(next)) {
      next = next.replace(/^- material_source:.*$/m, `- material_source: ${updates.materialLabel}`)
    }
  }
  if (updates.appliedAt && updates.appliedAt.trim()) {
    if (/^- applied_at:\s*未指定/m.test(next)) {
      next = next.replace(/^- applied_at:.*$/m, `- applied_at: ${updates.appliedAt.trim()}`)
    }
  }
  return next
}

async function applySupplementsToExisting(
  workspaceRoot: string,
  appDir: string,
  input: RecordApplicationInput,
): Promise<{
  materialSource: RecordApplicationResult['material_source']
  evidenceFrozen: boolean
  pdfFrozen: boolean
  pdfUpdated: boolean
  noteAppended: boolean
}> {
  const outcomePath = join(appDir, 'outcome.md')
  let outcomeText = (await exists(outcomePath)) ? await readFile(outcomePath, 'utf8') : ''
  let pdfUpdated = false
  let noteAppended = false

  if (input.pdf_path) {
    const pdfAbs = resolveWithinWorkspace(workspaceRoot, input.pdf_path)
    if (await exists(pdfAbs)) {
      const pdfBytes = await readFile(pdfAbs)
      await atomicWriteFile(join(appDir, 'resume.pdf'), pdfBytes)
      pdfUpdated = true
      outcomeText = updateOutcomeHeader(outcomeText, {
        pdfAttached: true,
        materialLabel: '实际提交件',
        appliedAt: input.applied_at,
      })
    }
  } else if (input.applied_at?.trim()) {
    outcomeText = updateOutcomeHeader(outcomeText, { appliedAt: input.applied_at })
  }

  const trimmedNote = input.note?.trim()
  if (trimmedNote) {
    // Idempotent note append: skip if exact note already exists in outcome.md
    const alreadyPresent = outcomeText
      .split(/\r?\n/)
      .some((line) => line.endsWith(`] ${trimmedNote}`) || line.trim() === trimmedNote)
    if (!alreadyPresent) {
      outcomeText = `${outcomeText.trimEnd()}\n- [${new Date().toISOString()}] ${trimmedNote}\n`
      noteAppended = true
    }
  }

  if (pdfUpdated || noteAppended || input.applied_at?.trim()) {
    await atomicWriteFile(outcomePath, outcomeText)
  }

  const pdfFrozen = await exists(join(appDir, 'resume.pdf'))
  const evidenceFrozen = await exists(join(appDir, 'evidence.json'))
  const materialSource: RecordApplicationResult['material_source'] =
    pdfFrozen || outcomeText.includes('实际提交件')
      ? 'actual_submission'
      : outcomeText.includes('当时草稿')
        ? 'workspace_draft'
        : 'no_resume'

  return { materialSource, evidenceFrozen, pdfFrozen, pdfUpdated, noteAppended }
}

/**
 * Internal unlocked implementation of application archival so `upsertJob`
 * can invoke it inside the same workspace lock without deadlocking.
 *
 * Semantics:
 * - First archival: stage artifacts in sibling `.tmp-*` dir, atomically move into place, advance stage >= applied.
 * - Same-application supplement (`!reapply` and existing app found): supplement PDF and/or idempotently append feedback note.
 * - Explicit reapply (`reapply: true`): if `application_id` already exists on disk, reuse it idempotently; otherwise create a new ID.
 */
export async function recordApplicationUnlocked(
  workspaceRoot: string,
  input: RecordApplicationInput,
  hooks?: ApplicationHooks,
): Promise<RecordApplicationResult> {
  const paths = await ensureCareerWorkspace(workspaceRoot)

  let existingId: string | undefined
  if (input.reapply) {
    // Explicit reapply retry idempotency: if caller supplied an existing application_id, reuse it
    if (input.application_id) {
      const candidateDir = resolveWithinWorkspace(paths.applicationsDir, input.application_id)
      if (await exists(candidateDir)) {
        existingId = input.application_id
      }
    }
  } else {
    existingId = input.application_id
      ? ((await exists(resolveWithinWorkspace(paths.applicationsDir, input.application_id)))
          ? input.application_id
          : undefined)
      : await findExistingApplicationId(workspaceRoot, input.job_key)
  }

  if (existingId) {
    const appDir = resolveWithinWorkspace(paths.applicationsDir, existingId)
    const supplement = await applySupplementsToExisting(workspaceRoot, appDir, input)
    if (hooks?.beforeIndexUpdate) {
      await hooks.beforeIndexUpdate(existingId)
    }
    const jobStage = await ensureJobStageAtLeastApplied(workspaceRoot, input.job_key)
    return stripUndefinedDeep({
      status: 'reused' as const,
      application_id: existingId,
      application_dir: appDir,
      job_stage: jobStage,
      material_source: supplement.materialSource,
      evidence_frozen: supplement.evidenceFrozen,
      pdf_frozen: supplement.pdfFrozen,
      pdf_updated: supplement.pdfUpdated,
      note_appended: supplement.noteAppended,
    })
  }

  const appId = input.application_id?.trim() || mintApplicationId(input.job_key)
  const targetDir = resolveWithinWorkspace(paths.applicationsDir, appId)
  const tempDir = join(paths.applicationsDir, `.tmp-${appId}-${randomBytes(3).toString('hex')}`)
  await mkdir(tempDir, { recursive: true })

  let evidenceFrozen = false
  let pdfFrozen = false
  let materialSource: RecordApplicationResult['material_source'] = 'no_resume'

  try {
    // Freeze JD if dossier exists
    const dossierPath = resolveWithinWorkspace(paths.dossiersDir, `${input.job_key}.md`)
    if (await exists(dossierPath)) {
      await copyFile(dossierPath, join(tempDir, 'jd.md'))
    }

    // Freeze resume YAML & matching evidence if available
    const resumePath = input.resume_path
      ? resolveWithinWorkspace(workspaceRoot, input.resume_path)
      : resolveWithinWorkspace(paths.resumesDir, `${input.job_key}.resume.yml`)

    if (await exists(resumePath)) {
      const resumeBytes = await readFile(resumePath)
      const resumeSha = sha256Hex(resumeBytes)
      await writeFile(join(tempDir, 'resume.yml'), resumeBytes)
      materialSource = input.is_submitted_artifact ? 'actual_submission' : 'workspace_draft'

      const evPath = deriveEvidencePath(resumePath)
      if (await exists(evPath)) {
        try {
          const evRaw = await readFile(evPath, 'utf8')
          const evParsed = JSON.parse(evRaw) as Partial<EvidenceFile>
          if (evParsed.resume_sha256 === resumeSha) {
            await writeFile(join(tempDir, 'evidence.json'), evRaw, 'utf8')
            evidenceFrozen = true
          }
        } catch {
          // Invalid evidence is not frozen into the snapshot
        }
      }
    }

    // Freeze optional PDF if explicitly supplied
    if (input.pdf_path) {
      const pdfAbs = resolveWithinWorkspace(workspaceRoot, input.pdf_path)
      if (await exists(pdfAbs)) {
        await copyFile(pdfAbs, join(tempDir, 'resume.pdf'))
        pdfFrozen = true
        materialSource = 'actual_submission'
      }
    }

    const materialLabel =
      materialSource === 'actual_submission'
        ? '实际提交件'
        : materialSource === 'workspace_draft'
          ? '当时草稿（工作区版本，非用户确认的实际提交附件）'
          : '无简历快照（按 JD 记录已投）'

    const outcomeLines = [
      `# 投递记录 · ${appId}`,
      '',
      `- job_key: ${input.job_key}`,
      `- application_id: ${appId}`,
      `- recorded_at: ${new Date().toISOString()}`,
      `- applied_at: ${input.applied_at?.trim() || '未指定（按记录日计）'}`,
      `- material_source: ${materialLabel}`,
      `- pdf_attached: ${pdfFrozen ? 'true' : 'false'}`,
      `- evidence_frozen: ${evidenceFrozen ? 'true' : 'false'}`,
      '',
      '## 跟进与反馈日志',
      ...(input.note?.trim() ? [`- [${new Date().toISOString()}] ${input.note.trim()}`] : []),
      '',
    ]

    await writeFile(join(tempDir, 'outcome.md'), outcomeLines.join('\n'), 'utf8')

    // Atomic commit of snapshot directory BEFORE updating index
    await atomicMoveDir(tempDir, targetDir)
  } catch (error) {
    await rm(tempDir, { recursive: true, force: true }).catch(() => undefined)
    throw error
  }

  if (hooks?.beforeIndexUpdate) {
    await hooks.beforeIndexUpdate(appId)
  }

  const jobStage = await ensureJobStageAtLeastApplied(workspaceRoot, input.job_key)

  return stripUndefinedDeep({
    status: 'created' as const,
    application_id: appId,
    application_dir: targetDir,
    job_stage: jobStage,
    material_source: materialSource,
    evidence_frozen: evidenceFrozen,
    pdf_frozen: pdfFrozen,
  })
}

export async function recordApplication(
  workspaceRoot: string,
  input: RecordApplicationInput,
  hooks?: ApplicationHooks,
): Promise<RecordApplicationResult> {
  return withWorkspaceLock(workspaceRoot, () =>
    recordApplicationUnlocked(workspaceRoot, input, hooks),
  )
}

export async function appendApplicationOutcome(
  workspaceRoot: string,
  applicationId: string,
  entry: string,
): Promise<string> {
  return withWorkspaceLock(workspaceRoot, async () => {
    const outcomePath = resolveWithinWorkspace(
      careerPaths(workspaceRoot).applicationsDir,
      join(applicationId, 'outcome.md'),
    )
    const prev = (await exists(outcomePath)) ? await readFile(outcomePath, 'utf8') : ''
    const trimmed = entry.trim()
    if (!trimmed) return outcomePath
    const alreadyPresent = prev
      .split(/\r?\n/)
      .some((line) => line.endsWith(`] ${trimmed}`) || line.trim() === trimmed)
    if (alreadyPresent) return outcomePath
    const next = `${prev.trimEnd()}\n- [${new Date().toISOString()}] ${trimmed}\n`
    await atomicWriteFile(outcomePath, next)
    return outcomePath
  })
}
