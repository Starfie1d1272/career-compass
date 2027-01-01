import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { dirname, join, resolve } from 'node:path'
import { parseCsvObjects } from './csv.ts'
import { readJobs, writeJobsUnlocked } from './job-store.ts'
import { appendDescription, dossierField, readDescription, separateHistory, updateRules, type JdKind } from './dossier.ts'
export { readJobs, writeJobsUnlocked }
import {
  atomicWriteFile,
  careerPaths,
  ensureCareerWorkspace,
  exists,
  localTodayIso,
  resolveWithinWorkspace,
  workspaceFile,
  requireId,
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
import { recordApplicationUnlocked, type RecordApplicationResult } from './applications.ts'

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

function buildDossierMarkdown(job: JobRecord, input: UpsertJobInput, existing?: string, prior?: JobRecord) {
  let md = separateHistory(existing || `# ${job.company} · ${job.role}\n\n## 基本信息\n- job_key: ${job.job_key}\n`)
  if (prior && (prior.company !== job.company || prior.role !== job.role) &&
      md.split(/\r?\n/, 1)[0] === `# ${prior.company} · ${prior.role}`) {
    md = md.replace(/^#.*/, () => `# ${job.company} · ${job.role}`)
  }
  const today = localTodayIso()
  const previous = readDescription(md)
  const date = input.source_date || input.verified_at || ''
  const failed = input.verification_failed
  const observed = input.verified_at || input.source_date
  const stale = Boolean((prior?.verified_at && observed && observed < prior.verified_at) ||
    (previous.date && date && date < previous.date))
  const meta = {
    '职位ID': input.external_job_id, '部门/团队': input.department,
    '投递渠道': input.channel, '渠道出处': input.channel_source,
    '邮箱/内推入口': input.referral_entry, '投递日期': input.applied_at, '历史简历': input.historical_resume_note,
  }
  if (!failed && !stale) {
    for (const [label, raw] of Object.entries(meta)) {
      const value = raw?.trim()
      if (!value || dossierField(md, label) === value) continue
      const old = dossierField(md, label)
      const line = `- ${label}: ${value.replace(/[\r\n]+/g, ' ')}`
      if (old) {
        md = md.replace(new RegExp(`^- ${label}[:：].*$`, 'm'), () => line)
        md += `\n## 变更记录（${today}）\n- ${label}（历史）: ${old}\n`
      } else if (/^## 基本信息$/m.test(md)) {
        md = md.replace(/^## 基本信息$/m, heading => `${heading}\n${line}`)
      } else {
        md = `## 基本信息\n${line}\n\n${md}`
      }
    }
  }
  const add = (heading: string, text?: string) => {
    const body = text?.trim()
    if (!body) return
    const block = `## ${heading}\n${body}`
    if (!md.includes(block)) md = `${md.trimEnd()}\n\n${block}\n`
  }
  if (failed) {
    add(`复查未核实（${today}）`, input.failure_note || '页面不可达')
  } else if (input.jd_text?.trim()) {
    if (stale) add(`历史 JD（${date}）`, input.jd_text)
    else md = appendDescription(md, { text: input.jd_text.trim(), kind: input.jd_kind ?? 'unknown', date })
  }
  if (stale || failed) add('历史规则', input.rules)
  else md = updateRules(md, input.rules, !!prior && prior.batch !== job.batch)
  add('工作推演与缺口', input.deduction)
  add('对照与反馈', input.comparison)
  add('回执与反馈', input.receipt_note)
  return md
}

export interface UpsertJobInput {
  job_key?: string
  company: string
  batch?: string
  department?: string
  role: string
  location?: string
  employment?: JobRecord['employment']
  cities?: string[]
  excluded_cities?: string[]
  jd_kind?: JdKind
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
    const dp = await workspaceFile(workspaceRoot, dossierPath(workspaceRoot, j.job_key))
    if (await exists(dp)) {
      const content = await readFile(dp, 'utf8')
      const extId = dossierField(content, '职位ID')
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
    for (const cities of [input.cities, input.excluded_cities]) {
      if (cities?.some(city => !city.trim() || city.includes('|'))) throw new Error('城市格式无效')
    }
    const batch = (input.batch ?? '').trim()
    const company = input.company.trim()
    const role = input.role.trim()
    const normUrl = normalizeJobUrl(input.source_url ?? '')
    const extId = (input.external_job_id ?? '').trim()

    let existingIdx = -1

    // 1. Explicit job_key match
    if (input.job_key) {
      requireId(input.job_key)
      existingIdx = jobs.findIndex((j) => j.job_key === input.job_key)
    }

    // 2. Priority match: (company, batch, external_job_id)
    if (!input.job_key && existingIdx < 0 && extId) {
      const dossierIds = await readAllDossierIds(workspaceRoot, jobs)
      existingIdx = jobs.findIndex(
        (j) =>
          j.company === company &&
          j.batch === batch &&
          dossierIds.get(j.job_key) === extId,
      )
    }

    // 3. Secondary match: (batch, normalized source_url)
    if (!input.job_key && existingIdx < 0 && normUrl) {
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

    const previousStage = jobs[existingIdx]?.stage
    let status: 'created' | 'updated'
    let savedJob: JobRecord
    let dp: string

    if (existingIdx >= 0) {
      const prev = jobs[existingIdx]
      const observed = input.verified_at || input.source_date
      const stale = Boolean(observed && prev.verified_at && observed < prev.verified_at)
      const keep = input.verification_failed || stale
      const changed = input.location?.trim() && prev.location !== input.location.trim()
      savedJob = {
        ...prev,
        company: keep ? prev.company : company || prev.company,
        batch: keep ? prev.batch : batch || prev.batch,
        role: keep ? prev.role : role || prev.role,
        location: keep ? prev.location : input.location?.trim() || prev.location,
        source_url: keep ? prev.source_url : input.source_url?.trim() || prev.source_url,
        employment: keep ? prev.employment : input.employment ?? prev.employment,
        cities: keep ? prev.cities : input.cities ?? (changed ? undefined : prev.cities),
        excluded_cities: keep ? prev.excluded_cities : input.excluded_cities ?? (changed ? undefined : prev.excluded_cities),
        verified_at: keep
          ? prev.verified_at
          : input.verified_at?.trim() || prev.verified_at,
        availability: keep
          ? prev.availability
          : input.availability ?? prev.availability,
        assessment: input.preserve_manual
          ? (prev.assessment || input.assessment?.trim() || '')
          : (input.assessment?.trim() ?? prev.assessment),
        stage: input.preserve_manual || (input.stage === 'applied' && STAGE_RANK[prev.stage] >= STAGE_RANK.applied)
          ? prev.stage
          : (input.stage ?? prev.stage),
        followed: input.preserve_manual
          ? prev.followed
          : (input.followed ?? prev.followed),
        deadline: keep ? prev.deadline : input.preserve_manual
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
      dp = await workspaceFile(workspaceRoot, dossierPath(workspaceRoot, savedJob.job_key))
      const prevDossier = (await exists(dp)) ? await readFile(dp, 'utf8') : undefined
      await atomicWriteFile(dp, buildDossierMarkdown(savedJob, input, prevDossier, prev))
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
        employment: input.employment,
        cities: input.cities,
        excluded_cities: input.excluded_cities,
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
      dp = await workspaceFile(workspaceRoot, dossierPath(workspaceRoot, jobKey))
      if (await exists(dp)) throw new Error(`档案已存在 ${jobKey}`)
      await atomicWriteFile(dp, buildDossierMarkdown(savedJob, input))
      status = 'created'
    }

    // Persist a discoverable job first, but never claim an application before its snapshot exists.
    if (input.stage === 'applied' && !input.preserve_manual && savedJob.stage === 'applied') {
      jobs[jobs.indexOf(savedJob)] = { ...savedJob, stage: previousStage ?? 'exploring' }
    }
    await writeJobsUnlocked(workspaceRoot, jobs)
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
  applied_at?: string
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
  | { readonly status: 'updated'; readonly job: JobRecord; readonly application?: RecordApplicationResult }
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

    const application = input.stage === 'applied'
      ? await recordApplicationUnlocked(workspaceRoot, { job_key: current.job_key, applied_at: input.applied_at })
      : undefined

    const next: JobRecord = {
      ...current,
      followed: input.toggle_follow ? !current.followed : (input.followed ?? current.followed),
      stage: application?.job_stage ?? input.stage ?? current.stage,
      availability: input.availability ?? current.availability,
      assessment: input.assessment !== undefined ? input.assessment : current.assessment,
      deadline: input.deadline !== undefined ? input.deadline : current.deadline,
      follow_up_on: input.follow_up_on !== undefined ? input.follow_up_on : current.follow_up_on,
      next_action: input.next_action !== undefined ? input.next_action : current.next_action,
    }

    jobs[idx] = next
    await writeJobsUnlocked(workspaceRoot, jobs)
    return { status: 'updated', job: next, ...(application && { application }) }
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
