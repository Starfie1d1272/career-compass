import { lstat, readFile, readdir, mkdir, rename, rm, stat, writeFile } from 'node:fs/promises'
import { randomBytes } from 'node:crypto'
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { setTimeout as delay } from 'node:timers/promises'

export function requireId(id: string): string {
  if (typeof id !== 'string' || !/^[\p{L}\p{N}_-][\p{L}\p{N}._-]*$/u.test(id)) {
    throw new Error(`无效标识 ${id}`)
  }
  return id
}

// Refuse aliases into a different workspace, including existing parent symlinks.
export async function workspaceFile(root: string, path: string) {
  const target = resolveWithinWorkspace(root, path)
  for (let item = target; item !== resolve(root); item = dirname(item)) {
    const info = await lstat(item).catch((error: NodeJS.ErrnoException) => {
      if (error.code !== 'ENOENT') throw error
    })
    if (info?.isSymbolicLink()) throw new Error(`路径越界 ${path}`)
  }
  return target
}

// SQLite's OS lock is released on crash. Never synchronously wait for another
// call that may be yielding to the same JS event loop. No content lives here.
export async function withWorkspaceLock<T>(workspaceRoot: string, fn: () => Promise<T>): Promise<T> {
  const path = await workspaceFile(workspaceRoot, 'career/.compass/writer.sqlite')
  await mkdir(dirname(path), { recursive: true })
  const db = new DatabaseSync(path)
  try {
    const started = Date.now()
    for (;;) {
      try {
        db.exec('BEGIN IMMEDIATE')
        break
      } catch (error) {
        if ((error as { errcode?: number }).errcode !== 5 || Date.now() - started > 15000) throw error
        await delay(20)
      }
    }
    return await fn()
  } finally {
    db.close()
  }
}

export async function readOptional(path: string) {
  try {
    return await readFile(path, 'utf8')
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined
    throw error
  }
}

export async function listEntries(path: string) {
  try {
    return (await readdir(path, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return []
    throw error
  }
}

export async function exists(path: string): Promise<boolean> {
  try {
    await stat(path)
    return true
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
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
  if (rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) {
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

const workspaceMarkers = ['profile.yml', 'preferences.md', 'knowledge.yml', 'experiences',
  'jobs', 'resumes', 'applications', 'materials', 'forms', 'reference', 'references', 'campus-knowledge']

export async function resolveCareerWorkspace(path: string, allowEmpty = false) {
  const root = resolve(path)
  const entries = await listEntries(root).catch(error => {
    if (error.code !== 'ENOTDIR') throw error
    throw new Error(`请选择包含 career/ 的目录或已有 career/ 目录：${root}`)
  })
  const isCareerRoot = (items: Awaited<ReturnType<typeof listEntries>>) =>
    items.some(entry => workspaceMarkers.includes(entry.name) && !entry.isSymbolicLink())
  const direct = basename(root) === 'career' && isCareerRoot(entries)
  const nested = entries.some(entry => entry.name === 'career' && entry.isDirectory()) &&
    isCareerRoot(await listEntries(join(root, 'career')))
  if (direct && nested) throw new Error(`发现两层 career/ 资料。请检查并分开两个资料库：${root}`)
  if (direct) return dirname(root)
  if (nested) return root
  if (allowEmpty && basename(root) !== 'career' && (await exists(root)) && !entries.length) return root
  throw new Error(`找不到 Career Compass 资料库：${root}。请选择包含 career/ 的父目录或已有 career/ 目录；新建请在空目录保存第一条岗位。`)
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
    knowledgePath: join(careerDir, 'knowledge.yml'),
    materialsDir: join(careerDir, 'materials'),
    formsDir: join(careerDir, 'forms'),
    resumesDir: join(careerDir, 'resumes'),
    applicationsDir: join(careerDir, 'applications'),
  }
}

export async function ensureCareerWorkspace(workspaceRoot: string) {
  const p = careerPaths(workspaceRoot)
  const dirs = [p.experiencesDir, p.dossiersDir, p.resumesDir, p.applicationsDir]
  await Promise.all(dirs.map(dir => workspaceFile(workspaceRoot, dir)))
  await Promise.all(dirs.map(dir => mkdir(dir, { recursive: true })))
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
