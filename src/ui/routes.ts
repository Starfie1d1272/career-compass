import type { WorkspaceResumeItem } from '../core/workbench.ts'

export function normalizeResumeQueryParam(raw: string): string {
  const cleaned = raw.trim().replaceAll('\\', '/').replace(/^\.\//, '').replace(/^\/+/, '')
  if (!cleaned) return ''
  if (cleaned.startsWith('resumes/') || cleaned.startsWith('applications/')) {
    return `career/${cleaned}`
  }
  return cleaned
}

export function resolveResumeSelection(
  current: string,
  items: readonly WorkspaceResumeItem[],
): string {
  const norm = normalizeResumeQueryParam(current)
  if (!norm) return items[0]?.path ?? ''
  if (items.length === 0) return norm

  const exact = items.find((item) => item.path === current || item.path === norm)
  if (exact) return exact.path

  const byDraftPrefix = items.find(
    (item) =>
      item.path === `career/resumes/${norm}` ||
      item.path === `career/resumes/${norm}.resume.yml` ||
      item.path === `career/resumes/${norm}.resume.yaml`,
  )
  if (byDraftPrefix) return byDraftPrefix.path

  const byFilename = items.find((item) => item.path.split('/').pop() === norm)
  if (byFilename) return byFilename.path

  const byStemOrDir = items.find((item) => {
    if (item.kind === 'draft') {
      const stem = item.path.split('/').pop()?.replace(/\.resume\.ya?ml$/i, '') ?? ''
      return stem === norm
    }
    return item.sublabel === norm
  })
  if (byStemOrDir) return byStemOrDir.path

  return norm
}
