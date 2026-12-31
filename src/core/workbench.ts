import { inspectWorkspace, resolveCurrent, type Inventory } from './workspace.ts'
import { impacts } from './impact.ts'
import { currentVersions } from './knowledge.ts'
import { discovery } from './context.ts'
import { stripUndefinedDeep } from './io.ts'

export function resumeItems(data: Inventory) {
  const jobs = new Map(data.jobs.map(job => [job.job_key, job]))
  return data.materials.filter(m => m.kind === 'resume').map(m => {
    const position = m.job && jobs.get(m.job)
    return {
      path: m.path, kind: m.application ? 'archived' as const : 'draft' as const,
      label: m.title, updatedAt: m.updatedAt,
      sublabel: m.application || (position ? [position.batch, position.location].filter(Boolean).join(' · ') : m.id),
    }
  })
}

export async function workbench(root: string) {
  const data = await inspectWorkspace(root, true)
  const { eligible, unresolved, conditional } = discovery(data, { task: 'discover_jobs' })
  const current = [...currentVersions(data.records).values()]
  const search = resolveCurrent(data, { task: 'discover_jobs' })
  return stripUndefinedDeep({
    ...data, impacts: impacts(data), current: current.map(r => `${r.id}@${r.revision}`),
    resumeItems: resumeItems(data), eligible: eligible.map(j => j.job_key), unresolved, conditional,
    constraints: [...search.active.values()].filter(r => r.kind === 'constraint'),
  })
}

export type WorkbenchData = Awaited<ReturnType<typeof workbench>>
export type WorkspaceResumeItem = ReturnType<typeof resumeItems>[number]
