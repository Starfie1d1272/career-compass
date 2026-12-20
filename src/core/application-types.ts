export interface ApplicationSummaryItem {
  readonly application_id: string
  readonly applied_at: string
  readonly recorded_at: string
  readonly material_source: string
  readonly has_resume: boolean
  readonly has_evidence: boolean
  readonly has_pdf: boolean
  readonly resume_rel_path: string
  readonly outcome_rel_path: string
  readonly latest_note: string
}

export function parseOutcomeSummary(
  appId: string,
  outcomeText: string,
  flags: { has_resume: boolean; has_evidence: boolean; has_pdf: boolean },
): ApplicationSummaryItem {
  const field = (name: string) => {
    const m = outcomeText.match(new RegExp(`^- ${name}:\\s*(.+)$`, 'm'))
    return m ? m[1].trim() : ''
  }
  const logLines = outcomeText
    .split(/\r?\n/)
    .filter((line) => /^- \[[^\]]+\]\s+/.test(line.trim()))
  const latestNote = logLines.length > 0 ? logLines[logLines.length - 1].replace(/^- /, '').trim() : ''

  return {
    application_id: appId,
    applied_at: field('applied_at'),
    recorded_at: field('recorded_at'),
    material_source: field('material_source') || '无简历快照',
    has_resume: flags.has_resume,
    has_evidence: flags.has_evidence,
    has_pdf: flags.has_pdf,
    resume_rel_path: `career/applications/${appId}/resume.yml`,
    outcome_rel_path: `career/applications/${appId}/outcome.md`,
    latest_note: latestNote,
  }
}
