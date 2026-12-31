import type { WorkbenchData } from '../core/workbench.ts'
import type { ApplicationSummaryItem } from '../core/applications.ts'
import type { JobStage } from '../core/job-types.ts'

export interface UiActionResult {
  readonly ok: boolean
  readonly message?: string
}

export interface AgentTriggerRequest {
  readonly kind: 'onboarding' | 'jd_tailor' | 'recheck_followed' | 'tailor_resume' | 'mock_interview'
  readonly prompt: string
  readonly jobKey?: string
}

export interface AgentTriggerResult {
  readonly ok: boolean
  readonly mode: 'sent' | 'copied'
  readonly message: string
  readonly prompt: string
}

/**
 * Lightweight 3-capability adapter injecting host-specific mechanics into the
 * pure React `src/ui/` components (DSH Desktop plugin vs local browser workbench).
 */
export interface CareerUiAdapter {
  readonly mode: 'dsh' | 'web'

  readonly review?: (fingerprint: string, verdict: 'accurate' | 'rewrite', reason: string) => Promise<UiActionResult>
  readonly loadWorkspace?: () => Promise<WorkbenchData>

  // 1. File read / watch
  readonly readBytes: (relPath: string, signal?: AbortSignal) => Promise<Uint8Array | null>
  readonly readText: (relPath: string, signal?: AbortSignal) => Promise<string | null>
  readonly watchPath: (relPath: string, onChange: () => void) => () => void
  readonly listApplications: (jobKey: string) => Promise<ApplicationSummaryItem[]>
  readonly openDocument: (relPath: string) => void

  // 2. Core mutation actions
  readonly toggleFollow: (jobKey: string) => Promise<UiActionResult>
  readonly markApplied: (jobKey: string, appliedAt?: string) => Promise<UiActionResult>
  readonly updateStage: (jobKey: string, stage: JobStage) => Promise<UiActionResult>

  // 3. Agent trigger action (send prompt in DSH, copy prompt in local browser)
  readonly triggerAgent: (req: AgentTriggerRequest) => Promise<AgentTriggerResult>
}
