import { mkdir, rename, rm, stat, writeFile } from 'node:fs/promises'
import { randomBytes } from 'node:crypto'
import { dirname, isAbsolute, join, relative, resolve } from 'node:path'

const workspaceLocks = new Map<string, Promise<unknown>>()

/**
 * Serialize all mutations targeting the same workspace root so concurrent tool
 * calls, MCP calls, or UI command invocations never lose fields or race on index updates.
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

/**
 * Resolve a target path strictly inside `workspaceRoot`.
 * Throws if the resolved path escapes the workspace boundary.
 */
export function resolveWithinWorkspace(workspaceRoot: string, targetPath: string): string {
  const root = resolve(workspaceRoot)
  const resolved = resolve(root, targetPath)
  const rel = relative(root, resolved)
  if (rel.startsWith('..') || isAbsolute(rel)) {
    throw new Error(`路径越界：${targetPath} 不在当前工作区 (${root}) 内。`)
  }
  return resolved
}

/**
 * Recursively remove explicit `undefined` object keys so results pass strict
 * lossless-JSON validation in host runtimes (e.g. DSH tool output checks) and MCP.
 */
export function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefinedDeep(item)) as unknown as T
  }
  if (value !== null && typeof value === 'object') {
    const proto = Object.getPrototypeOf(value)
    if (proto === Object.prototype || proto === null) {
      const out: Record<string, unknown> = {}
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
        if (v !== undefined) {
          out[k] = stripUndefinedDeep(v)
        }
      }
      return out as T
    }
  }
  return value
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
