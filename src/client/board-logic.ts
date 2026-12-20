import { TERMINAL_STAGES, type JobRecord, type JobStage } from '../shared/job-types.ts'

export type JobReminderBadge = 'due_follow_up' | 'closing_soon' | 'overdue_review' | null

export type PrimaryActionKind =
  | 'tailor_resume'
  | 'mark_applied'
  | 'mock_interview'
  | 'view_progress'

export interface DecoratedJobRow {
  readonly job: JobRecord
  readonly badge: JobReminderBadge
  readonly badgeLabel: string | null
  readonly priorityRank: number
  readonly primaryAction: {
    readonly kind: PrimaryActionKind
    readonly label: string
  }
}

export const STAGE_LABELS: Record<JobStage, string> = {
  exploring: '探索中',
  preparing: '准备中',
  applied: '已投递',
  interview: '面试中',
  offer: 'Offer',
  rejected: '未通过',
  withdrawn: '已撤回',
}

function parseIsoDay(value: string): number | null {
  const m = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return null
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
}

export function getLocalTodayIso(now: Date = new Date()): string {
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function derivePrimaryAction(job: JobRecord): DecoratedJobRow['primaryAction'] {
  if (TERMINAL_STAGES.has(job.stage)) {
    return { kind: 'view_progress', label: '查看复盘' }
  }
  if (job.stage === 'applied' || job.stage === 'interview') {
    return { kind: 'mock_interview', label: '模拟面试' }
  }
  if (job.stage === 'preparing') {
    return { kind: 'mark_applied', label: '标记已投' }
  }
  return { kind: 'tailor_resume', label: '定制简历' }
}

/**
 * Contract §3.2:
 * - Due follow-ups (`follow_up_on <= today`) and open unapplied deadlines within 7 days
 *   (`today <= deadline <= today + 7d`) float to the top.
 * - Overdue unapplied open jobs (`deadline < today`) are flagged `待复核`.
 * - Terminal stages (`offer`/`rejected`/`withdrawn`) receive NO reminders.
 * - Each `job_key` appears at most once.
 */
export function decorateAndSortJobs(
  jobs: readonly JobRecord[],
  todayIso: string = getLocalTodayIso(),
): DecoratedJobRow[] {
  const todayMs = parseIsoDay(todayIso) ?? Date.UTC(2026, 0, 1)
  const sevenDaysMs = todayMs + 7 * 86_400_000
  const seen = new Set<string>()
  const unique: JobRecord[] = []

  for (const job of jobs) {
    if (!job.job_key || seen.has(job.job_key)) continue
    seen.add(job.job_key)
    unique.push(job)
  }

  const decorated: DecoratedJobRow[] = unique.map((job) => {
    const isTerminal = TERMINAL_STAGES.has(job.stage)
    const isUnapplied = job.stage === 'exploring' || job.stage === 'preparing'
    const isOpen = job.availability !== 'closed'
    const followUpMs = parseIsoDay(job.follow_up_on)
    const deadlineMs = parseIsoDay(job.deadline)

    let badge: JobReminderBadge = null
    let badgeLabel: string | null = null
    let priorityRank = isTerminal ? 5 : job.followed ? 3 : 4

    if (!isTerminal) {
      if (isUnapplied && isOpen && deadlineMs !== null && deadlineMs >= todayMs && deadlineMs <= sevenDaysMs) {
        badge = 'closing_soon'
        badgeLabel = '7天内截止'
        priorityRank = 0
      } else if (followUpMs !== null && followUpMs <= todayMs) {
        badge = 'due_follow_up'
        badgeLabel = '跟进到期'
        priorityRank = 1
      } else if (isUnapplied && isOpen && deadlineMs !== null && deadlineMs < todayMs) {
        badge = 'overdue_review'
        badgeLabel = '待复核'
        priorityRank = 2
      }
    }

    return {
      job,
      badge,
      badgeLabel,
      priorityRank,
      primaryAction: derivePrimaryAction(job),
    }
  })

  return decorated.sort((a, b) => {
    if (a.priorityRank !== b.priorityRank) return a.priorityRank - b.priorityRank
    const ad = a.job.deadline || '9999-99-99'
    const bd = b.job.deadline || '9999-99-99'
    if (ad !== bd) return ad.localeCompare(bd)
    return a.job.company.localeCompare(b.job.company) || a.job.role.localeCompare(b.job.role)
  })
}
