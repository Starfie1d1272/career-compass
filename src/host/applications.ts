import { copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { randomBytes } from 'node:crypto'
import { join, resolve } from 'node:path'
import {
  atomicMoveDir,
  atomicWriteFile,
  careerPaths,
  ensureCareerWorkspace,
  exists,
  withWorkspaceLock,
} from './io.ts'
import { readJobs, STAGE_RANK, writeJobsUnlocked, type JobStage } from './jobs.ts'
import { deriveEvidencePath, sha256Hex, type EvidenceFile } from './evidence.ts'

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
}

function mintApplicationId(jobKey: string): string {
  const stamp = new Date().toISOString().replace(/[-:T.Z]/g, '').slice(0, 14)
  const suffix = randomBytes(2).toString('hex')
  const prefix = jobKey.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 20) || 'job'
  return `app-${prefix}-${stamp}-${suffix}`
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

async function ensureJobStageAtLeastApplied(
  workspaceRoot: string,
  jobKey: string,
): Promise<JobStage> {
  const jobs = await readJobs(workspaceRoot)
  const idx = jobs.findIndex((j) => j.job_key === jobKey)
  if (idx < 0) return 'applied'
  const current = jobs[idx]
  if (STAGE_RANK[current.stage] < STAGE_RANK.applied) {
    jobs[idx] = { ...current, stage: 'applied' }
    await writeJobsUnlocked(workspaceRoot, jobs)
    return 'applied'
  }
  return current.stage
}

/**
 * Contract §4.4: One-step idempotent application archival.
 *
 * - Stages all available artifacts in a sibling temp dir
 * - Atomically moves into `career/applications/<application_id>/`
 * - Then atomically updates `jobs.csv` (never downgrading interview/offer/rejected/withdrawn)
 * - Repeated calls or crash retries reuse the existing application directory for that job
 *   unless `reapply: true` is explicitly passed.
 */
export async function recordApplication(
  workspaceRoot: string,
  input: RecordApplicationInput,
  hooks?: ApplicationHooks,
): Promise<RecordApplicationResult> {
  return withWorkspaceLock(workspaceRoot, async () => {
    const paths = await ensureCareerWorkspace(workspaceRoot)

    // Reuse existing application directory on duplicate clicks or retries after index crash
    if (!input.reapply) {
      const existingId = input.application_id
        ? (await exists(join(paths.applicationsDir, input.application_id)) ? input.application_id : undefined)
        : await findExistingApplicationId(workspaceRoot, input.job_key)

      if (existingId) {
        const appDir = join(paths.applicationsDir, existingId)
        if (hooks?.beforeIndexUpdate) {
          await hooks.beforeIndexUpdate(existingId)
        }
        const jobStage = await ensureJobStageAtLeastApplied(workspaceRoot, input.job_key)
        const outcomeText = (await exists(join(appDir, 'outcome.md')))
          ? await readFile(join(appDir, 'outcome.md'), 'utf8')
          : ''
        const materialSource: RecordApplicationResult['material_source'] = outcomeText.includes('实际提交件')
          ? 'actual_submission'
          : outcomeText.includes('当时草稿')
            ? 'workspace_draft'
            : 'no_resume'
        return {
          status: 'reused',
          application_id: existingId,
          application_dir: appDir,
          job_stage: jobStage,
          material_source: materialSource,
          evidence_frozen: await exists(join(appDir, 'evidence.json')),
          pdf_frozen: await exists(join(appDir, 'resume.pdf')),
        }
      }
    }

    const appId = input.application_id?.trim() || mintApplicationId(input.job_key)
    const targetDir = join(paths.applicationsDir, appId)
    const tempDir = join(paths.applicationsDir, `.tmp-${appId}-${randomBytes(3).toString('hex')}`)
    await mkdir(tempDir, { recursive: true })

    let evidenceFrozen = false
    let pdfFrozen = false
    let materialSource: RecordApplicationResult['material_source'] = 'no_resume'

    try {
      // Freeze JD if dossier exists
      const dossierPath = join(paths.dossiersDir, `${input.job_key}.md`)
      if (await exists(dossierPath)) {
        await copyFile(dossierPath, join(tempDir, 'jd.md'))
      }

      // Freeze resume YAML & matching evidence if available
      const resumePath = input.resume_path
        ? resolve(workspaceRoot, input.resume_path)
        : join(paths.resumesDir, `${input.job_key}.resume.yml`)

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
        const pdfAbs = resolve(workspaceRoot, input.pdf_path)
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

    return {
      status: 'created',
      application_id: appId,
      application_dir: targetDir,
      job_stage: jobStage,
      material_source: materialSource,
      evidence_frozen: evidenceFrozen,
      pdf_frozen: pdfFrozen,
    }
  })
}

export async function appendApplicationOutcome(
  workspaceRoot: string,
  applicationId: string,
  entry: string,
): Promise<string> {
  return withWorkspaceLock(workspaceRoot, async () => {
    const outcomePath = join(careerPaths(workspaceRoot).applicationsDir, applicationId, 'outcome.md')
    const prev = (await exists(outcomePath)) ? await readFile(outcomePath, 'utf8') : ''
    const next = `${prev.trimEnd()}\n- [${new Date().toISOString()}] ${entry.trim()}\n`
    await atomicWriteFile(outcomePath, next)
    return outcomePath
  })
}
