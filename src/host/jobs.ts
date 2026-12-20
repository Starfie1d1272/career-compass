import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { dirname, join, resolve } from 'node:path'
import {
  JOBS_CSV_HEADERS,
  parseCsvObjects,
  serializeCsvObjects,
} from './csv.ts'
import {
  atomicWriteFile,
  careerPaths,
  ensureCareerWorkspace,
  exists,
  localTodayIso,
  sanitizeSlug,
  withWorkspaceLock,
} from './io.ts'

export type JobAvailability = 'unknown' | 'open' | 'closed'

export type JobStage =
  | 'exploring'
  | 'preparing'
  | 'applied'
  | 'interview'
  | 'offer'
  | 'rejected'
  | 'withdrawn'

export const TERMINAL_STAGES: ReadonlySet<JobStage> = new Set([
  'offer',
  'rejected',
  'withdrawn',
])

export const STAGE_RANK: Record<JobStage, number> = {
  exploring: 0,
  preparing: 1,
  applied: 2,
  interview: 3,
  offer: 4,
  rejected: 4,
  withdrawn: 4,
}

export interface JobRecord {
  job_key: string
  company: string
  batch: string
  role: string
  location: string
  source_url: string
  verified_at: string
  availability: JobAvailability
  assessment: string
  stage: JobStage
  followed: boolean
  deadline: string
  follow_up_on: string
  next_action: string
}

const VALID_AVAILABILITIES = new Set<JobAvailability>(['unknown', 'open', 'closed'])
const VALID_STAGES = new Set<JobStage>([
  'exploring',
  'preparing',
  'applied',
  'interview',
  'offer',
  'rejected',
  'withdrawn',
])

const TRACKING_QUERY_PARAMS = new Set([
  'spread',
  'hidemokabrand',
  'custombrand',
  'from',
  'ref',
  'source',
  'spm',
])

/**
 * Normalize a job detail URL while preserving identifying query parameters and
 * SPA hash fragments (e.g. `#/job/093114fd-...`). Only strips known tracking params.
 */
export function normalizeJobUrl(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) return ''
  try {
    const parsed = new URL(trimmed)
    const kept = new URLSearchParams()
    const keys = [...parsed.searchParams.keys()].sort()
    for (const key of keys) {
      const lower = key.toLowerCase()
      if (lower.startsWith('utm_') || TRACKING_QUERY_PARAMS.has(lower)) continue
      for (const value of parsed.searchParams.getAll(key)) {
        kept.append(key, value)
      }
    }
    parsed.search = kept.toString()
    // Normalize trailing slash on pathname except root "/"
    if (parsed.pathname.length > 1 && parsed.pathname.endsWith('/')) {
      parsed.pathname = parsed.pathname.slice(0, -1)
    }
    parsed.hostname = parsed.hostname.toLowerCase()
    return parsed.toString()
  } catch {
    return trimmed
  }
}

export function jobFromCsvRow(row: Record<string, string>): JobRecord {
  const availRaw = (row.availability ?? '').trim().toLowerCase() as JobAvailability
  const stageRaw = (row.stage ?? '').trim().toLowerCase() as JobStage
  const followedRaw = (row.followed ?? '').trim().toLowerCase()
  return {
    job_key: (row.job_key ?? '').trim(),
    company: (row.company ?? '').trim(),
    batch: (row.batch ?? '').trim(),
    role: (row.role ?? '').trim(),
    location: (row.location ?? '').trim(),
    source_url: (row.source_url ?? '').trim(),
    verified_at: (row.verified_at ?? '').trim(),
    availability: VALID_AVAILABILITIES.has(availRaw) ? availRaw : 'unknown',
    assessment: (row.assessment ?? '').trim(),
    stage: VALID_STAGES.has(stageRaw) ? stageRaw : 'exploring',
    followed: followedRaw === 'true' || followedRaw === '1' || followedRaw === 'yes',
    deadline: (row.deadline ?? '').trim(),
    follow_up_on: (row.follow_up_on ?? '').trim(),
    next_action: (row.next_action ?? '').trim(),
  }
}

export function jobToCsvRow(job: JobRecord): Record<string, string> {
  return {
    job_key: job.job_key,
    company: job.company,
    batch: job.batch,
    role: job.role,
    location: job.location,
    source_url: job.source_url,
    verified_at: job.verified_at,
    availability: job.availability,
    assessment: job.assessment,
    stage: job.stage,
    followed: job.followed ? 'true' : 'false',
    deadline: job.deadline,
    follow_up_on: job.follow_up_on,
    next_action: job.next_action,
  }
}

export async function readJobs(workspaceRoot: string): Promise<JobRecord[]> {
  const { jobsCsvPath } = careerPaths(workspaceRoot)
  if (!(await exists(jobsCsvPath))) return []
  const raw = await readFile(jobsCsvPath, 'utf8')
  return parseCsvObjects(raw).map(jobFromCsvRow).filter((j) => j.job_key.length > 0)
}

export async function writeJobsUnlocked(
  workspaceRoot: string,
  jobs: readonly JobRecord[],
): Promise<void> {
  const { jobsCsvPath } = careerPaths(workspaceRoot)
  const csv = serializeCsvObjects(
    JOBS_CSV_HEADERS,
    jobs.map(jobToCsvRow),
  )
  await atomicWriteFile(jobsCsvPath, csv)
}

export function generateJobKey(
  company: string,
  batch: string,
  role: string,
  identity?: string,
): string {
  const base = [sanitizeSlug(company, 'co'), sanitizeSlug(batch || 'general', 'batch'), sanitizeSlug(role, 'role')].join('-')
  const hash = createHash('sha256')
    .update(`${company}\0${batch}\0${role}\0${identity ?? ''}`)
    .digest('hex')
    .slice(0, 6)
  return `${base.slice(0, 48)}-${hash}`
}

function dossierPath(workspaceRoot: string, jobKey: string): string {
  return join(careerPaths(workspaceRoot).dossiersDir, `${jobKey}.md`)
}

function extractDossierExternalId(markdown: string): string {
  const match = markdown.match(/^- 职位ID:\s*(.+)$/m)
  return match ? match[1].trim() : ''
}

function buildDossierMarkdown(
  job: JobRecord,
  extra: {
    external_job_id?: string
    channel?: string
    jd_text?: string
    rules?: string
    deduction?: string
    comparison?: string
    source_date?: string
    verification_failed?: boolean
    failure_note?: string
    historical_resume_note?: string
    receipt_note?: string
  },
  existingContent?: string,
): string {
  const now = localTodayIso()
  if (existingContent) {
    let next = existingContent
    if (extra.external_job_id && !extractDossierExternalId(next)) {
      next = next.replace(/(^## 基本信息\n)/m, `$1- 职位ID: ${extra.external_job_id}\n`)
    }
    const updates: string[] = []
    if (extra.jd_text) {
      updates.push(`\n### 更新的 JD 原文（${extra.source_date ?? now}）\n\n${extra.jd_text.trim()}\n`)
    }
    if (extra.verification_failed) {
      updates.push(`\n- [${now}] 复查未核实（保留旧原文与上次核验日 ${job.verified_at || '未知'}）：${extra.failure_note || '页面不可达或需登录验证'}\n`)
    }
    if (extra.rules) {
      updates.push(`\n### 校招规则补充（${now}）\n\n${extra.rules.trim()}\n`)
    }
    if (extra.deduction) {
      updates.push(`\n### 工作推演与缺口（${now}）\n\n${extra.deduction.trim()}\n`)
    }
    if (extra.comparison) {
      updates.push(`\n### 对照反馈（${now}）\n\n${extra.comparison.trim()}\n`)
    }
    if (extra.receipt_note) {
      updates.push(`\n- [${now}] 回执/反馈：${extra.receipt_note.trim()}\n`)
    }
    return updates.length > 0 ? `${next.trimEnd()}\n${updates.join('')}` : next
  }

  const lines: string[] = [
    `# ${job.company} · ${job.role}`,
    '',
    '## 基本信息',
    `- job_key: ${job.job_key}`,
    `- 批次: ${job.batch || '未标注'}`,
    `- 地点: ${job.location || '未标注'}`,
    ...(extra.external_job_id ? [`- 职位ID: ${extra.external_job_id}`] : []),
    ...(extra.channel ? [`- 投递渠道: ${extra.channel}`] : []),
    `- 来源链接: ${job.source_url || '无'}`,
    `- 上次核验日: ${job.verified_at || '未核实'}`,
    ...(extra.historical_resume_note ? [`- 历史简历: ${extra.historical_resume_note}`] : []),
    '',
    '## JD 原文',
    extra.jd_text?.trim()
      ? `> 来源日期：${extra.source_date ?? (job.verified_at || now)}\n\n${extra.jd_text.trim()}`
      : '待补充公开招聘原文。',
    '',
    '## 当批规则与门槛',
    extra.rules?.trim() || '待核对当期官方校招规则（届别、到岗、转正、志愿互斥、内推顺序）。',
    '',
    '## 工作推演与缺口',
    extra.deduction?.trim() || '待补充日常重复工作、交付物与个人证据缺口。',
    '',
    '## 对照与反馈',
    extra.comparison?.trim() || '暂无对照记录。',
    '',
    '## 核验与跟进日志',
    ...(extra.verification_failed
      ? [`- [${now}] 复查失败：${extra.failure_note || '无法访问或需要登录'}（未标记关闭）`]
      : job.verified_at
        ? [`- [${job.verified_at}] 首次核验入库`]
        : [`- [${now}] 建档（待核实）`]),
    ...(extra.receipt_note ? [`- [${now}] 历史回执/反馈：${extra.receipt_note.trim()}`] : []),
    '',
  ]
  return lines.join('\n')
}

export interface UpsertJobInput {
  job_key?: string
  company: string
  batch?: string
  role: string
  location?: string
  source_url?: string
  external_job_id?: string
  verified_at?: string
  availability?: JobAvailability
  assessment?: string
  stage?: JobStage
  followed?: boolean
  deadline?: string
  follow_up_on?: string
  next_action?: string
  channel?: string
  jd_text?: string
  rules?: string
  deduction?: string
  comparison?: string
  source_date?: string
  verification_failed?: boolean
  failure_note?: string
  historical_resume_note?: string
  receipt_note?: string
  /** When true, bypass possible-duplicate prompt and create a new record explicitly. */
  allow_duplicate?: boolean
  /** Internal flag for legacy CSV import: preserve existing manual fields. */
  preserve_manual?: boolean
}

export type UpsertJobResult =
  | {
    readonly status: 'created' | 'updated'
    readonly job: JobRecord
    readonly dossier_path: string
  }
  | {
    readonly status: 'possible_duplicate'
    readonly message: string
    readonly candidates: JobRecord[]
  }

async function readAllDossierIds(workspaceRoot: string, jobs: readonly JobRecord[]): Promise<Map<string, string>> {
  const map = new Map<string, string>()
  for (const j of jobs) {
    const dp = dossierPath(workspaceRoot, j.job_key)
    if (await exists(dp)) {
      const content = await readFile(dp, 'utf8')
      const extId = extractDossierExternalId(content)
      if (extId) map.set(j.job_key, extId)
    }
  }
  return map
}

export async function upsertJob(
  workspaceRoot: string,
  input: UpsertJobInput,
): Promise<UpsertJobResult> {
  return withWorkspaceLock(workspaceRoot, async () => {
    await ensureCareerWorkspace(workspaceRoot)
    const jobs = await readJobs(workspaceRoot)
    const batch = (input.batch ?? '').trim()
    const company = input.company.trim()
    const role = input.role.trim()
    const normUrl = normalizeJobUrl(input.source_url ?? '')
    const extId = (input.external_job_id ?? '').trim()

    let existingIdx = -1

    // 1. Explicit job_key match
    if (input.job_key) {
      existingIdx = jobs.findIndex((j) => j.job_key === input.job_key)
    }

    // 2. Priority match: (company, batch, external_job_id)
    if (existingIdx < 0 && extId) {
      const dossierIds = await readAllDossierIds(workspaceRoot, jobs)
      existingIdx = jobs.findIndex(
        (j) =>
          j.company === company &&
          j.batch === batch &&
          dossierIds.get(j.job_key) === extId,
      )
    }

    // 3. Secondary match: (batch, normalized source_url)
    if (existingIdx < 0 && normUrl) {
      existingIdx = jobs.findIndex(
        (j) =>
          j.batch === batch &&
          j.source_url.length > 0 &&
          normalizeJobUrl(j.source_url) === normUrl,
      )
    }

    // 4. Possible duplicate guard: same (company, batch, role) with no reliable ID/URL match
    if (existingIdx < 0 && !input.allow_duplicate) {
      const sameName = jobs.filter(
        (j) => j.company === company && j.batch === batch && j.role === role,
      )
      if (sameName.length > 0) {
        return {
          status: 'possible_duplicate',
          message: `发现同批次同名岗位「${company} · ${role}」（共 ${sameName.length} 条），缺乏可靠职位 ID 或链接匹配，未自动合并。请确认是否为同一岗位或传入 job_key / external_job_id / source_url。`,
          candidates: sameName,
        }
      }
    }

    if (existingIdx >= 0) {
      const prev = jobs[existingIdx]
      const updated: JobRecord = {
        ...prev,
        company: company || prev.company,
        batch: batch || prev.batch,
        role: role || prev.role,
        location: input.location?.trim() || prev.location,
        source_url: input.source_url?.trim() || prev.source_url,
        // Contract §4.2: failed verification NEVER overwrites verified_at or flips availability to closed
        verified_at: input.verification_failed
          ? prev.verified_at
          : input.verified_at?.trim() || prev.verified_at,
        availability: input.verification_failed
          ? prev.availability
          : input.availability ?? prev.availability,
        assessment: input.preserve_manual
          ? (prev.assessment || input.assessment?.trim() || '')
          : (input.assessment?.trim() ?? prev.assessment),
        stage: input.preserve_manual
          ? prev.stage
          : (input.stage ?? prev.stage),
        followed: input.preserve_manual
          ? prev.followed
          : (input.followed ?? prev.followed),
        deadline: input.preserve_manual
          ? (prev.deadline || input.deadline?.trim() || '')
          : (input.deadline?.trim() ?? prev.deadline),
        follow_up_on: input.preserve_manual
          ? (prev.follow_up_on || input.follow_up_on?.trim() || '')
          : (input.follow_up_on?.trim() ?? prev.follow_up_on),
        next_action: input.preserve_manual
          ? (prev.next_action || input.next_action?.trim() || '')
          : (input.next_action?.trim() ?? prev.next_action),
      }
      jobs[existingIdx] = updated
      const dp = dossierPath(workspaceRoot, updated.job_key)
      const prevDossier = (await exists(dp)) ? await readFile(dp, 'utf8') : undefined
      await atomicWriteFile(dp, buildDossierMarkdown(updated, input, prevDossier))
      await writeJobsUnlocked(workspaceRoot, jobs)
      return { status: 'updated', job: updated, dossier_path: dp }
    }

    // Create new job
    const jobKey =
      input.job_key?.trim() ||
      generateJobKey(company, batch, role, extId || normUrl || `${jobs.length}`)

    const created: JobRecord = {
      job_key: jobKey,
      company,
      batch,
      role,
      location: input.location?.trim() ?? '',
      source_url: input.source_url?.trim() ?? '',
      verified_at: input.verification_failed ? '' : (input.verified_at?.trim() ?? ''),
      availability: input.verification_failed ? 'unknown' : (input.availability ?? 'unknown'),
      assessment: input.assessment?.trim() ?? '',
      stage: input.stage ?? 'exploring',
      followed: input.followed ?? false,
      deadline: input.deadline?.trim() ?? '',
      follow_up_on: input.follow_up_on?.trim() ?? '',
      next_action: input.next_action?.trim() ?? '',
    }

    jobs.push(created)
    const dp = dossierPath(workspaceRoot, jobKey)
    await atomicWriteFile(dp, buildDossierMarkdown(created, input))
    await writeJobsUnlocked(workspaceRoot, jobs)
    return { status: 'created', job: created, dossier_path: dp }
  })
}

export interface StatusConflict {
  readonly field: keyof JobRecord
  readonly expected: string
  readonly actual: string
}

export interface UpdateJobStatusInput {
  job_key: string
  followed?: boolean
  toggle_follow?: boolean
  stage?: JobStage
  availability?: JobAvailability
  assessment?: string
  deadline?: string
  follow_up_on?: string
  next_action?: string
  /** Optional baseline values read before editing; mismatch returns conflict instead of overwriting. */
  expected?: Partial<Record<keyof JobRecord, string | boolean>>
}

export type UpdateJobStatusResult =
  | { readonly status: 'updated'; readonly job: JobRecord }
  | { readonly status: 'not_found'; readonly message: string }
  | { readonly status: 'conflict'; readonly job: JobRecord; readonly conflicts: StatusConflict[] }

export async function updateJobStatus(
  workspaceRoot: string,
  input: UpdateJobStatusInput,
): Promise<UpdateJobStatusResult> {
  return withWorkspaceLock(workspaceRoot, async () => {
    await ensureCareerWorkspace(workspaceRoot)
    const jobs = await readJobs(workspaceRoot)
    const idx = jobs.findIndex((j) => j.job_key === input.job_key)
    if (idx < 0) {
      return { status: 'not_found', message: `未找到岗位 job_key="${input.job_key}"。` }
    }

    const current = jobs[idx]

    if (input.expected) {
      const conflicts: StatusConflict[] = []
      for (const [key, expectedVal] of Object.entries(input.expected)) {
        const field = key as keyof JobRecord
        const actualVal = current[field]
        if (String(actualVal) !== String(expectedVal)) {
          conflicts.push({
            field,
            expected: String(expectedVal),
            actual: String(actualVal),
          })
        }
      }
      if (conflicts.length > 0) {
        return { status: 'conflict', job: current, conflicts }
      }
    }

    const next: JobRecord = {
      ...current,
      followed: input.toggle_follow ? !current.followed : (input.followed ?? current.followed),
      stage: input.stage ?? current.stage,
      // Closing a job never clears stage
      availability: input.availability ?? current.availability,
      assessment: input.assessment !== undefined ? input.assessment : current.assessment,
      deadline: input.deadline !== undefined ? input.deadline : current.deadline,
      follow_up_on: input.follow_up_on !== undefined ? input.follow_up_on : current.follow_up_on,
      next_action: input.next_action !== undefined ? input.next_action : current.next_action,
    }

    jobs[idx] = next
    await writeJobsUnlocked(workspaceRoot, jobs)
    return { status: 'updated', job: next }
  })
}

function mapLegacyStage(raw: string): JobStage {
  const s = raw.trim()
  if (!s) return 'exploring'
  if (s.includes('offer') || s.includes('录用') || s.includes('Offer')) return 'offer'
  if (s.includes('拒') || s.includes('挂') || s.includes('未通过') || s.includes('淘汰')) return 'rejected'
  if (s.includes('撤回') || s.includes('放弃')) return 'withdrawn'
  if (s.includes('面')) return 'interview'
  if (s.includes('已投') || s.includes('笔试') || s.includes('测评') || s.includes('投递中')) return 'applied'
  if (s.includes('准备')) return 'preparing'
  return 'exploring'
}

function mapLegacyAvailability(raw: string): JobAvailability {
  const s = raw.trim()
  if (s.includes('关闭') || s.includes('截止') || s.includes('结束')) return 'closed'
  if (s.includes('投递入口') || s.includes('开放') || s.includes('热招') || s.includes('招聘中')) return 'open'
  return 'unknown'
}

export interface ImportLegacyResult {
  readonly imported: number
  readonly updated: number
  readonly skipped_duplicates: number
  readonly total_rows: number
}

/**
 * Import Chinese campus-recruitment CSV (e.g. `career-plan/求职/岗位.csv`)
 * preserving manual fields on re-import and resolving relative `历史JD` links.
 */
export async function importLegacyJobsCsv(
  workspaceRoot: string,
  csvPath: string,
): Promise<ImportLegacyResult> {
  const absCsvPath = resolve(csvPath)
  const raw = await readFile(absCsvPath, 'utf8')
  const rows = parseCsvObjects(raw)
  const csvDir = dirname(absCsvPath)

  let imported = 0
  let updated = 0
  let skipped_duplicates = 0

  for (const row of rows) {
    const company = (row['企业'] ?? row.company ?? '').trim()
    const role = (row['岗位'] ?? row.role ?? '').trim()
    if (!company || !role) continue

    const batch = (row['批次'] ?? row.batch ?? '').trim()
    const extId = (row['职位ID'] ?? row.external_job_id ?? '').trim()
    const location = (row['工作地'] ?? row.location ?? '').trim()
    const sourceUrl = (row['岗位链接'] ?? row.source_url ?? '').trim()
    const verifiedAt = (row['核对日期'] ?? row.verified_at ?? '').trim()
    const sourceDate = (row['来源日期'] ?? '').trim()
    const deadline = (row['截止日'] ?? row.deadline ?? '').trim()
    const followUpOn = (row['跟进日'] ?? row.follow_up_on ?? '').trim()
    const nextAction = (row['下一步'] ?? row.next_action ?? '').trim()
    const stageRaw = (row['投递进度'] ?? row.stage ?? '').trim()
    const stage = mapLegacyStage(stageRaw)
    const availability = mapLegacyAvailability(row['当前状态'] ?? row.availability ?? '')
    const assessment = (row['匹配点与缺口'] ?? row.assessment ?? '').trim()
    const receipt = (row['回执或反馈'] ?? '').trim()
    const channel = (row['首选投递方式'] ?? '').trim()
    const relJd = (row['历史JD'] ?? '').trim()
    const resumeField = (row['简历与作品'] ?? '').trim()

    let jdText: string | undefined
    if (relJd) {
      const candidatePath = resolve(csvDir, relJd)
      if (await exists(candidatePath)) {
        jdText = await readFile(candidatePath, 'utf8')
      }
    }

    const ruleParts: string[] = []
    if (row['毕业及专业要求']) ruleParts.push(`- 毕业及专业要求：${row['毕业及专业要求']}`)
    if (row['到岗与出勤']) ruleParts.push(`- 到岗与出勤：${row['到岗与出勤']}`)
    if (row['转正条件']) ruleParts.push(`- 转正条件：${row['转正条件']}`)
    if (row['标题附件及投递顺序']) ruleParts.push(`- 标题附件及投递顺序：${row['标题附件及投递顺序']}`)

    const res = await upsertJob(workspaceRoot, {
      company,
      batch,
      role,
      location,
      source_url: sourceUrl,
      external_job_id: extId,
      verified_at: verifiedAt,
      availability,
      assessment,
      stage,
      deadline,
      follow_up_on: followUpOn,
      next_action: nextAction,
      channel,
      jd_text: jdText,
      source_date: sourceDate || verifiedAt || undefined,
      rules: ruleParts.length > 0 ? ruleParts.join('\n') : undefined,
      historical_resume_note:
        stage !== 'exploring' && stage !== 'preparing' && !resumeField
          ? '未知（导入记录未附历史提交版简历，不可用当前草稿补造）'
          : resumeField || undefined,
      receipt_note: receipt || undefined,
      preserve_manual: true,
    })

    if (res.status === 'created') imported++
    else if (res.status === 'updated') updated++
    else skipped_duplicates++
  }

  return { imported, updated, skipped_duplicates, total_rows: rows.length }
}
