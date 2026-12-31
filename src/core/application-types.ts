export type ArtifactKind = 'resume' | 'evidence' | 'pdf' | 'jd' | 'web_form' | 'receipt' | 'rules' | 'plan' | 'form_evidence' | 'form_plan'
export type ArtifactState = 'submitted' | 'draft' | 'unconfirmed' | 'read_back' | 'snapshot'

export interface Artifact {
  kind: ArtifactKind
  file: string
  sha256: string
  for_file?: string
  state: ArtifactState
  coverage?: 'partial' | 'complete' | 'unknown'
  recorded_at?: string
}

export interface ApplicationManifest {
  version: 1
  job_key: string
  application_id: string
  recorded_at: string
  applied_at: string
  title?: string
  confirmation: 'user' | 'legacy'
  channel?: string
  cities?: string[]
  artifacts: Artifact[]
}

export interface ApplicationSummaryItem {
  readonly application_id: string
  readonly job_key?: string
  readonly applied_at: string
  readonly recorded_at: string
  readonly material_source: string
  readonly has_resume: boolean
  readonly has_evidence: boolean
  readonly has_pdf: boolean
  readonly resume_rel_path: string
  readonly outcome_rel_path: string
  readonly latest_note: string
  readonly title?: string
  readonly confirmation?: ApplicationManifest['confirmation']
  readonly artifacts?: Artifact[]
  readonly channel?: string
  readonly cities?: string[]
}

export function outcomeField(text: string, name: string) {
  // Both "- **field**: `value`" and "- field: value" occur in old archives.
  const header = text.split(/^## /m, 1)[0]
  const match = header.match(new RegExp(`^[-*][ \\t]+(?:\\*\\*)?${name}(?:\\*\\*)?[:：][ \\t]*(.*)$`, 'm'))
  return match?.[1].trim().replace(/^`(.+)`$/, '$1') ?? ''
}

export function parseOutcomeSummary(
  appId: string,
  outcomeText: string,
  flags: { has_resume: boolean; has_evidence: boolean; has_pdf: boolean },
  manifest?: ApplicationManifest,
): ApplicationSummaryItem {
  const field = (name: string) => outcomeField(outcomeText, name)
  const lines = outcomeText.split(/\r?\n/).filter(line => /^- (?:\[[^\]]+\]\s+|\d{4}-\d\d-\d\d[：:])/.test(line))
  const files = manifest?.artifacts ?? []
  const submitted = files.some(a => ['resume', 'pdf'].includes(a.kind) && a.state === 'submitted')
  const draft = files.some(a => ['resume', 'pdf'].includes(a.kind) && a.state === 'draft')
  const source = submitted ? '实际提交件' : draft ? '当时草稿' : (flags.has_pdf || flags.has_resume) ? '附件待核' : '无简历快照'
  const applied = field('applied_at')
  return {
    application_id: appId,
    job_key: manifest?.job_key ?? field('job_key'),
    applied_at: manifest?.applied_at ?? (applied.startsWith('未指定') ? '' : applied),
    recorded_at: manifest?.recorded_at ?? field('recorded_at'),
    material_source: manifest ? source : field('material_source') || source,
    ...flags,
    resume_rel_path: `career/applications/${appId}/${files.find(a => a.kind === 'resume')?.file ?? 'resume.yml'}`,
    outcome_rel_path: `career/applications/${appId}/outcome.md`,
    latest_note: lines.at(-1)?.slice(2).trim() ?? '',
    ...(manifest && {
      confirmation: manifest.confirmation, artifacts: files,
      ...(manifest.title && { title: manifest.title }),
      ...(manifest.channel && { channel: manifest.channel }), ...(manifest.cities && { cities: manifest.cities }),
    }),
  }
}
