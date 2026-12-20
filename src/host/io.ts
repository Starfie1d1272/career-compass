import { mkdir, rename, rm, stat, writeFile } from 'node:fs/promises'
import { randomBytes } from 'node:crypto'
import { dirname, join, resolve } from 'node:path'
import type { AgentLike, ToolRunContext } from '../types/dsh.ts'

const workspaceLocks = new Map<string, Promise<unknown>>()

/**
 * Serialize all mutations targeting the same workspace root so concurrent tool
 * calls or UI command invocations never lose fields or race on index updates.
 */
export async function withWorkspaceLock<T>(
  workspaceRoot: string,
  fn: () => Promise<T>,
): Promise<T> {
  const key = resolve(workspaceRoot)
  const previous = workspaceLocks.get(key) ?? Promise.resolve()
  const next = previous.catch(() => undefined).then(fn)
  workspaceLocks.set(key, next)
  try {
    return await next
  } finally {
    if (workspaceLocks.get(key) === next) {
      workspaceLocks.delete(key)
    }
  }
}

export async function exists(path: string): Promise<boolean> {
  try {
    await stat(path)
    return true
  } catch {
    return false
  }
}

export async function atomicWriteFile(targetPath: string, content: string | Uint8Array): Promise<void> {
  const dir = dirname(targetPath)
  await mkdir(dir, { recursive: true })
  const tmpPath = join(dir, `.${randomBytes(6).toString('hex')}.tmp`)
  try {
    await writeFile(tmpPath, content)
    await rename(tmpPath, targetPath)
  } catch (error) {
    await rm(tmpPath, { force: true }).catch(() => undefined)
    throw error
  }
}

export async function atomicMoveDir(tempDir: string, targetDir: string): Promise<void> {
  await mkdir(dirname(targetDir), { recursive: true })
  await rename(tempDir, targetDir)
}

export function careerPaths(workspaceRoot: string) {
  const root = resolve(workspaceRoot)
  const careerDir = join(root, 'career')
  return {
    root,
    careerDir,
    profilePath: join(careerDir, 'profile.yml'),
    experiencesDir: join(careerDir, 'experiences'),
    preferencesPath: join(careerDir, 'preferences.md'),
    campusKnowledgeDir: join(careerDir, 'campus-knowledge'),
    jobsDir: join(careerDir, 'jobs'),
    jobsCsvPath: join(careerDir, 'jobs', 'jobs.csv'),
    dossiersDir: join(careerDir, 'jobs', 'dossiers'),
    resumesDir: join(careerDir, 'resumes'),
    applicationsDir: join(careerDir, 'applications'),
  }
}

export async function ensureCareerWorkspace(workspaceRoot: string) {
  const p = careerPaths(workspaceRoot)
  await Promise.all([
    mkdir(p.experiencesDir, { recursive: true }),
    mkdir(p.dossiersDir, { recursive: true }),
    mkdir(p.resumesDir, { recursive: true }),
    mkdir(p.applicationsDir, { recursive: true }),
  ])
  return p
}

export function resolveWorkspaceRoot(
  ctx?: ToolRunContext | { readonly agent?: AgentLike },
  explicitRoot?: string,
): string {
  if (explicitRoot && explicitRoot.trim()) {
    return resolve(explicitRoot.trim())
  }
  const fromHost = ctx && 'host' in ctx ? ctx.host?.cwd : undefined
  const fromAgent = ctx?.agent?.cwd ?? ctx?.agent?.session?.meta?.cwd ?? ctx?.agent?.session?.cwd
  return resolve(fromHost || fromAgent || process.cwd())
}

export function localTodayIso(date: Date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function sanitizeSlug(input: string, fallback = 'item'): string {
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_-]+/gu, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
  return cleaned.slice(0, 64) || fallback
}
