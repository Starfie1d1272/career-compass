import { join } from 'node:path'
import { readFile } from 'node:fs/promises'
import { listArchives, saveManifest } from './archives.ts'
import { separateHistory } from './dossier.ts'
import { atomicWriteFile, readOptional, resolveCareerWorkspace, withWorkspaceLock, workspaceFile } from './io.ts'
import { checkResult } from './impact.ts'
import { captureResume } from './materials.ts'
import { saveLibrary } from './knowledge.ts'
import { inspectWorkspace } from './workspace.ts'

export async function migrate(root: string, options: { apply?: boolean; capture_resumes?: boolean } = {}) {
  root = await resolveCareerWorkspace(root)
  const run = async () => {
    const before = await inspectWorkspace(root, { audit: true })
    const check = checkResult(before)
    const actions: { action: string; path: string }[] = []
    const writes: (() => Promise<unknown>)[] = []
    if (before.legacyConstraint) {
      const { version, records, reviews, legacyConstraint } = before
      actions.push({ action: 'confirmed_search_scope', path: 'career/knowledge.yml' })
      writes.push(() => saveLibrary(root, { version, records: [...records, legacyConstraint], reviews }))
    }
    for (const job of before.jobs) {
      const path = `career/jobs/dossiers/${job.job_key}.md`
      const file = await workspaceFile(root, path)
      const old = await readOptional(file)
      if (!old) continue
      const next = separateHistory(old)
      if (old === next) continue
      actions.push({ action: 'archive_header', path })
      writes.push(async () => {
        if (await readFile(file, 'utf8') !== old) throw new Error(`档案已变化 ${path}`)
        await atomicWriteFile(file, next)
      })
    }
    for (const { legacy, manifest, dir } of check.ok ? await listArchives(root) : []) {
      if (!legacy) continue
      actions.push({ action: 'manifest', path: `career/applications/${manifest.application_id}/manifest.yml` })
      writes.push(async () => {
        if (await readOptional(join(dir, 'manifest.yml')) !== undefined) throw new Error('清单已变化')
        await saveManifest(dir, manifest)
      })
    }
    if (options.capture_resumes === true) {
      for (const m of before.materials) {
        if (m.kind !== 'resume' || m.application || m.source || !m.path.endsWith('.resume.yml')) continue
        actions.push({ action: 'capture', path: m.path })
        writes.push(() => captureResume(root, m.id, m.job))
      }
    }
    if (options.apply !== true || !check.ok) return { applied: false, actions, ...check }
    for (const write of writes) await write()
    return { applied: true, actions, ...checkResult(await inspectWorkspace(root, { audit: true })) }
  }
  return options.apply === true ? withWorkspaceLock(root, run) : run()
}
