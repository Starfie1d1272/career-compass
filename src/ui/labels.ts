import type { ApplicationSummaryItem } from '../core/application-types.ts'
import type { WorkbenchData } from '../core/workbench.ts'
import type { Material } from '../core/workspace.ts'

export function jobTitle(data: WorkbenchData, key?: string) {
  const job = data.jobs.find(j => j.job_key === key)
  return job ? `${job.company} · ${job.role}` : undefined
}

export function applicationTitle(data: WorkbenchData, app: ApplicationSummaryItem) {
  return app.title || jobTitle(data, app.job_key) || '历史投递'
}

export function materialSubtitle(data: WorkbenchData, material: Material) {
  if (material.application) {
    const app = data.applications.find(a => a.application_id === material.application)
    return [app?.applied_at || '日期待核', '历史投递'].join(' · ')
  }
  const job = data.jobs.find(j => j.job_key === material.job)
  return [job?.batch, job?.location].filter(Boolean).join(' · ') ||
    new Date(material.updatedAt).toLocaleDateString('zh-CN')
}

export function experienceTitle(data: WorkbenchData, id: string) {
  return data.experiences.find(e => e.id === id)?.title || '经历原文'
}

export function recordText(data: WorkbenchData, id: string, revision: number) {
  return data.records.find(r => r.id === id && r.revision === revision)?.text || '记录待核'
}

export const artifactLabels = {
  jd: '岗位描述', pdf: '简历 PDF', resume: '简历与出处', web_form: '网申字段', rules: '招聘规则', receipt: '投递回执',
}

export function documentTitle(data: WorkbenchData, path: string) {
  const material = data.materials.find(m => m.path === path || m.mapping === path || m.source === path)
  if (material) return material.title
  const experience = data.experiences.find(e => e.path === path)
  if (experience) return experience.title
  const app = data.applications.find(a => path.startsWith(`career/applications/${a.application_id}/`))
  if (app) {
    const artifact = app.artifacts?.find(a => path.endsWith('/' + a.file))
    const name = artifact && artifactLabels[artifact.kind as keyof typeof artifactLabels]
    return [applicationTitle(data, app), name || (path === app.outcome_rel_path ? '跟进记录' : '投递资料')].join(' · ')
  }
  const job = data.jobs.find(j => path === `career/jobs/dossiers/${j.job_key}.md`)
  if (job) return `${job.company} · ${job.role}`
  if (path === data.originals.profile) return '个人资料'
  if (path === data.originals.preferences) return '个人偏好'
  if (path === 'career/knowledge.yml') return '知识库'
  if (path === 'career/jobs/jobs.csv') return '岗位列表'
  return path.split('/').at(-1) || '原件'
}

// Journal lines written by recordApplication use ISO timestamps; retain the
// original instant in the downloadable journal and show the calendar date here.
export function journalText(text: string) {
  return text.replace(/^(\s*(?:- )?)\[(\d{4}-\d{2}-\d{2})T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z\] /gm, '$1$2 · ')
}
