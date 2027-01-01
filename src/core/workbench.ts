import { inspectWorkspace, resolveCurrent, type Inventory } from './workspace.ts'
import { impacts } from './impact.ts'
import { currentVersions } from './knowledge.ts'
import { discovery } from './context.ts'
import { referenceDirs, referenceFiles } from './originals.ts'
import { resolveCareerWorkspace, stripUndefinedDeep } from './io.ts'

export function resumeItems(data: Inventory) {
  const jobs = new Map(data.jobs.map(job => [job.job_key, job]))
  return data.materials.filter(m => m.kind === 'resume').map(m => {
    const position = m.job && jobs.get(m.job)
    return {
      path: m.path, kind: m.application ? 'archived' as const : 'draft' as const,
      label: m.title, updatedAt: m.updatedAt,
      sublabel: m.application ? (data.applications.find(a => a.application_id === m.application)?.applied_at || '日期待核') :
        (position ? [position.batch, position.location].filter(Boolean).join(' · ') : new Date(m.updatedAt).toLocaleDateString('zh-CN')),
    }
  })
}

export async function workbench(root: string) {
  root = await resolveCareerWorkspace(root, true)
  const data = await inspectWorkspace(root, { audit: true, allowEmpty: true })
  const references = (await Promise.all(referenceDirs.map(dir => referenceFiles(root, dir)))).flat()
  const { eligible, unresolved, conditional, recheck } = discovery(data, { task: 'discover_jobs' })
  const current = [...currentVersions(data.records).values()]
  const search = resolveCurrent(data, { task: 'discover_jobs' })
  return stripUndefinedDeep({
    jobs: data.jobs, descriptions: data.descriptions, materials: data.materials, applications: data.applications,
    experiences: data.experiences, records: data.records, issues: data.issues, originals: data.originals, references,
    impacts: impacts(data), current: current.map(r => `${r.id}@${r.revision}`),
    resumeItems: resumeItems(data), eligible: eligible.map(j => j.job_key), unresolved, conditional, recheck,
    constraints: [...search.active.values()].filter(r => r.kind === 'constraint'),
  })
}

export type WorkbenchData = Awaited<ReturnType<typeof workbench>>
export type WorkspaceResumeItem = ReturnType<typeof resumeItems>[number]
