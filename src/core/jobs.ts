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
  resolveWithinWorkspace,
  sanitizeSlug,
  stripUndefinedDeep,
  withWorkspaceLock,
} from './io.ts'
import {
  jobFromCsvRow,
  jobToCsvRow,
  STAGE_RANK,
  TERMINAL_STAGES,
  type JobAvailability,
  type JobRecord,
  type JobStage,
} from './job-types.ts'
import { recordApplicationUnlocked } from './applications.ts'

export {
  jobFromCsvRow,
  jobToCsvRow,
  STAGE_RANK,
  TERMINAL_STAGES,
  type JobAvailability,
  type JobRecord,
  type JobStage,
}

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
    if (parsed.hash.includes('?')) {
      const qIdx = parsed.hash.indexOf('?')
      const hashPath = parsed.hash.slice(0, qIdx)
      const hashParams = new URLSearchParams(parsed.hash.slice(qIdx + 1))
      const keptHash = new URLSearchParams()
      const hashKeys = [...hashParams.keys()].sort()
      for (const key of hashKeys) {
        const lower = key.toLowerCase()
        if (lower.startsWith('utm_') || TRACKING_QUERY_PARAMS.has(lower)) continue
        for (const value of hashParams.getAll(key)) {
          keptHash.append(key, value)
        }
      }
      const nextHashQuery = keptHash.toString()
      parsed.hash = nextHashQuery ? `${hashPath}?${nextHashQuery}` : hashPath
    }
    if (parsed.pathname.length > 1 && parsed.pathname.endsWith('/')) {
      parsed.pathname = parsed.pathname.slice(0, -1)
    }
    parsed.hostname = parsed.hostname.toLowerCase()
    return parsed.toString()
  } catch {
    return trimmed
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
  const base = [
    sanitizeSlug(company, 'co'),
    sanitizeSlug(batch || 'general', 'batch'),
    sanitizeSlug(role, 'role'),
  ].join('-')
  const hash = createHash('sha256')
    .update(`${company}\0${batch}\0${role}\0${identity ?? ''}`)
    .digest('hex')
    .slice(0, 6)
  return `${base.slice(0, 48)}-${hash}`
}

function dossierPath(workspaceRoot: string, jobKey: string): string {
  return resolveWithinWorkspace(careerPaths(workspaceRoot).dossiersDir, `${jobKey}.md`)
}

function extractDossierExternalId(markdown: string): string {
  const match = markdown.match(/^- 职位ID:\s*(.+)$/m)
  return match ? match[1].trim() : ''
}

function normalizeForDedup(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

function ensureMetaLine(markdown: string, label: string, value: string | undefined): string {
  const trimmed = value?.trim()
  if (!trimmed) return markdown
  const prefix = `- ${label}:`
  if (markdown.includes(prefix)) return markdown
  return markdown.replace(/(^## 基本信息\n)/m, `$1${prefix} ${trimmed}\n`)
}

function buildDossierMarkdown(
  job: JobRecord,
  extra: {
    external_job_id?: string
    department?: string
    channel?: string
    channel_source?: string
    referral_entry?: string
    applied_at?: string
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
    next = ensureMetaLine(next, '职位ID', extra.external_job_id)
    next = ensureMetaLine(next, '部门/团队', extra.department)
    next = ensureMetaLine(next, '投递渠道', extra.channel)
    next = ensureMetaLine(next, '渠道出处', extra.channel_source)
    next = ensureMetaLine(next, '邮箱/内推入口', extra.referral_entry)
    next = ensureMetaLine(next, '投递日期', extra.applied_at)
    next = ensureMetaLine(next, '历史简历', extra.historical_resume_note)

    const normExisting = normalizeForDedup(next)
    const updates: string[] = []

    if (extra.jd_text?.trim() && !normExisting.includes(normalizeForDedup(extra.jd_text))) {
      updates.push(`\n### 更新的 JD 原文（${extra.source_date ?? now}）\n\n${extra.jd_text.trim()}\n`)
    }
    if (extra.verification_failed) {
      const noteText = extra.failure_note || '页面不可达或需登录验证'
      const line = `- [${now}] 复查未核实（保留旧原文与上次核验日 ${job.verified_at || '未知'}）：${noteText}`
      if (!next.includes(line)) {
        updates.push(`\n${line}\n`)
      }
    }
    if (extra.rules?.trim() && !normExisting.includes(normalizeForDedup(extra.rules))) {
      updates.push(`\n### 校招规则补充（${now}）\n\n${extra.rules.trim()}\n`)
    }
    if (extra.deduction?.trim() && !normExisting.includes(normalizeForDedup(extra.deduction))) {
      updates.push(`\n### 工作推演与缺口（${now}）\n\n${extra.deduction.trim()}\n`)
    }
    if (extra.comparison?.trim() && !normExisting.includes(normalizeForDedup(extra.comparison))) {
      updates.push(`\n### 对照反馈（${now}）\n\n${extra.comparison.trim()}\n`)
    }
    if (extra.receipt_note?.trim() && !normExisting.includes(normalizeForDedup(extra.receipt_note))) {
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
    ...(extra.department?.trim() ? [`- 部门/团队: ${extra.department.trim()}`] : []),
    `- 地点: ${job.location || '未标注'}`,
    ...(extra.external_job_id?.trim() ? [`- 职位ID: ${extra.external_job_id.trim()}`] : []),
    ...(extra.channel?.trim() ? [`- 投递渠道: ${extra.channel.trim()}`] : []),
    ...(extra.channel_source?.trim() ? [`- 渠道出处: ${extra.channel_source.trim()}`] : []),
    ...(extra.referral_entry?.trim() ? [`- 邮箱/内推入口: ${extra.referral_entry.trim()}`] : []),
    ...(extra.applied_at?.trim() ? [`- 投递日期: ${extra.applied_at.trim()}`] : []),
    `- 来源链接: ${job.source_url || '无'}`,
    `- 上次核验日: ${job.verified_at || '未核实'}`,
    ...(extra.historical_resume_note?.trim() ? [`- 历史简历: ${extra.historical_resume_note.trim()}`] : []),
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
    ...(extra.receipt_note?.trim() ? [`- [${now}] 历史回执/反馈：${extra.receipt_note.trim()}`] : []),
    '',
  ]
  return lines.join('\n')
}

export interface UpsertJobInput {
  job_key?: string
  company: string
  batch?: string
  department?: string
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
  channel_source?: string
  referral_entry?: string
  applied_at?: string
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
    readonly application_id?: string
  }
  | {
    readonly status: 'possible_duplicate'
    readonly message: string
    readonly candidates: JobRecord[]
  }

async function readAllDossierIds(
  workspaceRoot: string,
  jobs: readonly JobRecord[],
): Promise<Map<string, string>> {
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
        return stripUndefinedDeep({
          status: 'possible_duplicate' as const,
          message: `发现同批次同名岗位「${company} · ${role}」（共 ${sameName.length} 条），缺乏可靠职位 ID 或链接匹配，未自动合并。请确认是否为同一岗位或传入 job_key / external_job_id / source_url。`,
          candidates: sameName,
        })
      }
    }

    let status: 'created' | 'updated'
    let savedJob: JobRecord
    let dp: string

    if (existingIdx >= 0) {
      const prev = jobs[existingIdx]
      savedJob = {
        ...prev,
        company: company || prev.company,
        batch: batch || prev.batch,
        role: role || prev.role,
        location: input.location?.trim() || prev.location,
        source_url: input.source_url?.trim() || prev.source_url,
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
      jobs[existingIdx] = savedJob
      dp = dossierPath(workspaceRoot, savedJob.job_key)
      const prevDossier = (await exists(dp)) ? await readFile(dp, 'utf8') : undefined
      await atomicWriteFile(dp, buildDossierMarkdown(savedJob, input, prevDossier))
      await writeJobsUnlocked(workspaceRoot, jobs)
      status = 'updated'
    } else {
      const jobKey =
        input.job_key?.trim() ||
        generateJobKey(company, batch, role, extId || normUrl || `${jobs.length}`)

      savedJob = {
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
      jobs.push(savedJob)
      dp = dossierPath(workspaceRoot, jobKey)
      await atomicWriteFile(dp, buildDossierMarkdown(savedJob, input))
      await writeJobsUnlocked(workspaceRoot, jobs)
      status = 'created'
    }

    // P1 #5: When upserting with stage='applied', run unified archival flow so snapshot is created
    let applicationId: string | undefined
    if (input.stage === 'applied' && !input.preserve_manual) {
      const appRes = await recordApplicationUnlocked(workspaceRoot, {
        job_key: savedJob.job_key,
        applied_at: input.applied_at,
        note: input.receipt_note,
      })
      applicationId = appRes.application_id
    }

    return stripUndefinedDeep({
      status,
      job: savedJob,
      dossier_path: dp,
      ...(applicationId ? { application_id: applicationId } : {}),
    })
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

function formatBatchRuleLine(row: Record<string, string>): string {
  const parts: string[] = []
  const label = [row['届别'], row['招聘类型']].filter(Boolean).join('')
  if (row['开放状态']) parts.push(`开放状态=${row['开放状态']}`)
  if (row['开始日']) parts.push(`开始=${row['开始日']}`)
  if (row['截止日']) parts.push(`截止=${row['截止日']}`)
  if (row['志愿及跨批次规则']) parts.push(`规则=${row['志愿及跨批次规则']}`)
  if (row['往年参考']) parts.push(`往年参考=${row['往年参考']}`)
  if (row['官方来源']) parts.push(`来源=${row['官方来源']}`)
  if (parts.length === 0) return ''
  return `- 批次「${label || '通用'}」：${parts.join('；')}`
}

export interface ImportLegacyResult {
  readonly imported: number
  readonly updated: number
  readonly skipped_duplicates: number
  readonly total_rows: number
  readonly batch_rules_merged: number
}

/**
 * Import user-specified read-only Chinese campus-recruitment CSV (e.g. `career-plan/求职/岗位.csv`)
 * preserving manual fields on re-import, keeping dossiers idempotent, and merging sibling `批次.csv` rules.
 */
export async function importLegacyJobsCsv(
  workspaceRoot: string,
  csvPath: string,
): Promise<ImportLegacyResult> {
  const absCsvPath = resolve(csvPath)
  const raw = await readFile(absCsvPath, 'utf8')
  const rows = parseCsvObjects(raw)
  const csvDir = dirname(absCsvPath)

  // Read sibling 批次.csv if present
  const batchCsvPath = join(csvDir, '批次.csv')
  const batchRows = (await exists(batchCsvPath))
    ? parseCsvObjects(await readFile(batchCsvPath, 'utf8'))
    : []

  let imported = 0
  let updated = 0
  let skipped_duplicates = 0
  let batch_rules_merged = 0

  for (const row of rows) {
    const company = (row['企业'] ?? row.company ?? '').trim()
    const role = (row['岗位'] ?? row.role ?? '').trim()
    if (!company || !role) continue

    const batch = (row['批次'] ?? row.batch ?? '').trim()
    const department = (row['部门或团队'] ?? row.department ?? '').trim()
    const extId = (row['职位ID'] ?? row.external_job_id ?? '').trim()
    const location = (row['工作地'] ?? row.location ?? '').trim()
    const sourceUrl = (row['岗位链接'] ?? row.source_url ?? '').trim()
    const verifiedAt = (row['核对日期'] ?? row.verified_at ?? '').trim()
    const sourceDate = (row['来源日期'] ?? '').trim()
    const deadline = (row['截止日'] ?? row.deadline ?? '').trim()
    const followUpOn = (row['跟进日'] ?? row.follow_up_on ?? '').trim()
    const nextAction = (row['下一步'] ?? row.next_action ?? '').trim()
    const appliedAt = (row['投递日期'] ?? row.applied_at ?? '').trim()
    const stageRaw = (row['投递进度'] ?? row.stage ?? '').trim()
    const stage = mapLegacyStage(stageRaw)
    const availability = mapLegacyAvailability(row['当前状态'] ?? row.availability ?? '')
    const assessment = (row['匹配点与缺口'] ?? row.assessment ?? '').trim()
    const receipt = (row['回执或反馈'] ?? '').trim()
    const channel = (row['首选投递方式'] ?? '').trim()
    const channelSource = (row['渠道出处'] ?? row.channel_source ?? '').trim()
    const referralEntry = (row['团队公开邮箱或内推入口'] ?? row.referral_entry ?? '').trim()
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

    // Merge matching sibling 批次.csv rules for this company
    const matchingBatchLines = batchRows
      .filter((b) => (b['企业'] ?? '').trim() === company)
      .filter((b) => {
        const year = (b['届别'] ?? '').trim()
        return !year || year === '待核实' || !batch || batch.includes(year)
      })
      .map(formatBatchRuleLine)
      .filter(Boolean)

    if (matchingBatchLines.length > 0) {
      ruleParts.push(...matchingBatchLines)
      batch_rules_merged += matchingBatchLines.length
    }

    const res = await upsertJob(workspaceRoot, {
      company,
      batch,
      department,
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
      channel_source: channelSource,
      referral_entry: referralEntry,
      applied_at: appliedAt,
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

  return { imported, updated, skipped_duplicates, total_rows: rows.length, batch_rules_merged }
}
