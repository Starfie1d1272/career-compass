import { resolveCareerWorkspace } from './io.ts'
import { reviewImpact } from './impact.ts'
import { workbench } from './workbench.ts'
import { listJobApplications } from './archives.ts'
import { importLegacyJobsCsv, updateJobStatus, type JobStage } from './jobs.ts'
import { recordApplication } from './applications.ts'

export interface CareerCommandResult {
  readonly kind: 'success' | 'error'
  readonly text: string
}

const VALID_STAGES = new Set<JobStage>([
  'exploring',
  'preparing',
  'applied',
  'interview',
  'offer',
  'rejected',
  'withdrawn',
])

/**
 * Parse `/career <subcommand> <arg1> [arg2...]` directly without invoking a model turn.
 * Shared by DSH Host command handler and the local browser workbench HTTP API.
 */
export async function executeCareerCommand(
  workspaceRoot: string,
  rawInput: string,
): Promise<CareerCommandResult> {
  const parts = rawInput.trim().split(/\s+/).filter(Boolean)
  const sub = parts[0]

  if (!sub) {
    return {
      kind: 'error',
      text: 'Usage: /career <toggle-follow|mark-applied|update-status|import-csv> <args>',
    }
  }

  try {
    workspaceRoot = await resolveCareerWorkspace(workspaceRoot, sub === 'workspace' || sub === 'import-csv')
    switch (sub) {
      case 'review': {
        const [, fingerprint, verdict, ...note] = parts
        if (verdict !== 'accurate' && verdict !== 'rewrite') throw new Error('复核结论无效')
        await reviewImpact(workspaceRoot, { fingerprint, verdict, reason: note.join(' ') })
        return { kind: 'success', text: '已复核' }
      }
      case 'workspace':
        return { kind: 'success', text: JSON.stringify(await workbench(workspaceRoot)) }
      case 'applications':
        return { kind: 'success', text: JSON.stringify(await listJobApplications(workspaceRoot, parts[1])) }
      case 'toggle-follow': {
        const jobKey = parts[1]
        if (!jobKey) return { kind: 'error', text: 'Missing job_key for toggle-follow.' }
        const res = await updateJobStatus(workspaceRoot, { job_key: jobKey, toggle_follow: true })
        if (res.status !== 'updated') {
          return {
            kind: 'error',
            text: res.status === 'not_found' ? res.message : 'Status conflict detected.',
          }
        }
        return {
          kind: 'success',
          text: `${res.job.job_key}: followed=${String(res.job.followed)}`,
        }
      }

      case 'mark-applied': {
        const jobKey = parts[1]
        if (!jobKey) return { kind: 'error', text: 'Missing job_key for mark-applied.' }
        const appliedAt = parts[2]
        const res = await recordApplication(workspaceRoot, {
          job_key: jobKey,
          applied_at: appliedAt,
        })
        return {
          kind: 'success',
          text: `${jobKey}: ${res.status} application ${res.application_id} (stage=${res.job_stage})`,
        }
      }

      case 'update-status': {
        const jobKey = parts[1]
        const stageRaw = parts[2] as JobStage | undefined
        if (!jobKey || !stageRaw || !VALID_STAGES.has(stageRaw)) {
          return {
            kind: 'error',
            text: 'Usage: /career update-status <job_key> <exploring|preparing|applied|interview|offer|rejected|withdrawn>',
          }
        }
        if (stageRaw === 'applied') {
          const app = await recordApplication(workspaceRoot, { job_key: jobKey })
          return {
            kind: 'success',
            text: `${jobKey}: ${app.status} application ${app.application_id} (stage=${app.job_stage})`,
          }
        }
        const res = await updateJobStatus(workspaceRoot, { job_key: jobKey, stage: stageRaw })
        if (res.status !== 'updated') {
          return {
            kind: 'error',
            text: res.status === 'not_found' ? res.message : 'Status conflict detected.',
          }
        }
        return {
          kind: 'success',
          text: `${res.job.job_key}: stage=${res.job.stage}`,
        }
      }

      case 'import-csv': {
        const csvPath = rawInput.trim().slice('import-csv'.length).trim()
        if (!csvPath) return { kind: 'error', text: 'Missing CSV path for import-csv.' }
        const res = await importLegacyJobsCsv(workspaceRoot, csvPath)
        return {
          kind: 'success',
          text: `Imported ${res.imported}, updated ${res.updated}, skipped ${res.skipped_duplicates} (total ${res.total_rows}, batch rules ${res.batch_rules_merged}).`,
        }
      }

      default:
        return {
          kind: 'error',
          text: `Unknown /career subcommand: ${sub}`,
        }
    }
  } catch (error) {
    return {
      kind: 'error',
      text: error instanceof Error ? error.message : String(error),
    }
  }
}
