import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { basename, dirname, join } from 'node:path'
import { enumerateVisibleBullets } from '../resume/pointers.ts'
import { parseResumeYaml } from '../resume/schema.ts'
import { pinned, pinIssues, resolveKnowledge, readLibrary, type Pin, type Knowledge, type Scope } from './knowledge.ts'
import {
  atomicWriteFile,
  ensureCareerWorkspace,
  exists,
  resolveWithinWorkspace,
  workspaceFile,
  requireId,
  readOptional,
  stripUndefinedDeep,
  withWorkspaceLock,
} from './io.ts'

export interface EvidenceSourceInput {
  readonly id: string
  readonly quote: string
}

export interface EvidenceClaimInput {
  readonly text: string
  readonly itemName?: string
  readonly sectionId?: string
  readonly sources: readonly EvidenceSourceInput[]
  readonly supports?: readonly Pin[]
  readonly expression?: Pin
  readonly reason?: string
}

export interface ExcludedClaimInput {
  readonly text: string
  readonly reason: string
}

export interface ResolvedEvidenceClaim {
  readonly text: string
  readonly pointer?: string
  readonly itemName?: string
  readonly sectionId?: string
  readonly sources: readonly EvidenceSourceInput[]
  readonly supports?: readonly Pin[]
  readonly expression?: Pin
  readonly reason?: string
  readonly verified: boolean
  readonly issue?: string
}

export type EvidenceNeedsReviewReason =
  | 'stale_fact'
  | 'not_found'
  | 'ambiguous'
  | 'missing_claim'
  | 'missing_source'
  | 'empty_quote'
  | 'missing_source_file'
  | 'quote_not_found'

export interface EvidenceNeedsReviewItem {
  readonly text: string
  readonly reason: EvidenceNeedsReviewReason
  readonly candidates?: readonly string[]
  readonly detail: string
}

export interface EvidenceFile {
  readonly version: 1
  readonly resume_sha256: string
  readonly plan_sha256?: string
  readonly generated_at: string
  readonly claims: readonly ResolvedEvidenceClaim[]
  readonly excluded?: readonly ExcludedClaimInput[]
  readonly needs_review: readonly EvidenceNeedsReviewItem[]
}

export function sha256Hex(data: Buffer | Uint8Array | string): string {
  return createHash('sha256').update(data).digest('hex')
}

export function normalizeWhitespace(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

export function deriveEvidencePath(resumePath: string): string {
  const name = basename(resumePath)
  if (name.endsWith('.resume.yml')) {
    return join(dirname(resumePath), `${name.slice(0, -'.resume.yml'.length)}.evidence.json`)
  }
  if (name.endsWith('.resume.yaml')) {
    return join(dirname(resumePath), `${name.slice(0, -'.resume.yaml'.length)}.evidence.json`)
  }
  return join(dirname(resumePath), 'evidence.json')
}

export interface ValidateResumeInput {
  readonly job_key: string
  readonly resume_path?: string
  readonly claims?: readonly EvidenceClaimInput[]
  readonly replace_mappings?: boolean
  readonly excluded?: readonly ExcludedClaimInput[]
}

export type ValidateResumeResult =
  | {
    readonly ok: true
    readonly resume_path: string
    readonly evidence_path: string
    readonly evidence: EvidenceFile
  }
  | {
    readonly ok: false
    readonly resume_path: string
    readonly issues: readonly { readonly path: string; readonly message: string; readonly line?: number }[]
  }

export function claimIssues(claim: EvidenceClaimInput, records: Knowledge[], active: Map<string, Knowledge>) {
  const invalid = pinIssues(active, claim.supports)
  for (const pin of claim.supports ?? []) {
    if (active.get(pin.id)?.kind !== 'fact' && !invalid.includes(pin)) invalid.push(pin)
  }
  if (claim.expression) {
    const expression = pinned(records, claim.expression)
    if (expression?.kind !== 'expression' || expression.status !== 'confirmed' ||
      expression.text !== claim.text || !active.has(expression.id)) invalid.push(claim.expression)
    else invalid.push(...pinIssues(active, expression.supports))
  }
  return invalid
}

export async function buildEvidence(
  workspaceRoot: string,
  resumePath: string,
  rawBytes: Buffer,
  input: ValidateResumeInput,
  records: Knowledge[],
  scope: Scope = { task: 'tailor_resume', job: input.job_key },
): Promise<ValidateResumeResult> {
  const resumeSha256 = sha256Hex(rawBytes)
  const rawYaml = rawBytes.toString('utf8')

  const parsed = parseResumeYaml(rawYaml)
  if (!parsed.ok) {
    return stripUndefinedDeep({ ok: false as const, resume_path: resumePath, issues: parsed.issues })
  }

  const { active } = resolveKnowledge(records, scope)
  const visibleBullets = enumerateVisibleBullets(parsed.document)
  const claimsOut: ResolvedEvidenceClaim[] = []
  const needsReview: EvidenceNeedsReviewItem[] = []
  const experienceCache = new Map<string, string | null>()

  const readExperience = async (id: string): Promise<string | null> => {
    if (experienceCache.has(id)) return experienceCache.get(id) ?? null
    let expPath: string
    try {
      expPath = await workspaceFile(workspaceRoot, `career/experiences/${requireId(id)}.md`)
    } catch {
      experienceCache.set(id, null)
      return null
    }
    if (!(await exists(expPath))) {
      experienceCache.set(id, null)
      return null
    }
    const content = await readFile(expPath, 'utf8')
    experienceCache.set(id, content)
    return content
  }

  for (const claim of input.claims ?? []) {
    const targetText = claim.text
    let matches = visibleBullets.filter((b) => b.text === targetText)

    if (matches.length > 1 && claim.itemName) {
      matches = matches.filter((b) => b.itemName === claim.itemName)
    }
    if (matches.length > 1 && claim.sectionId) {
      matches = matches.filter((b) => b.sectionId === claim.sectionId)
    }

    let pointer: string | undefined
    let issue: string | undefined
    let verified = true

    if (matches.length === 0) {
      verified = false
      issue = '正文中未精确匹配到该要点（可能已隐藏或已改写）。'
      needsReview.push({
        text: targetText,
        reason: 'not_found',
        detail: issue,
      })
    } else if (matches.length > 1) {
      verified = false
      const candidates = matches.map((m) => m.pointer)
      issue = `正文中存在 ${matches.length} 处相同文本，未猜测位置，请补充 itemName 或 sectionId。`
      needsReview.push({
        text: targetText,
        reason: 'ambiguous',
        candidates,
        detail: issue,
      })
    } else {
      pointer = matches[0].pointer
    }

    // P0 #3: Empty sources never count as verified
    const sources = Array.isArray(claim.sources) ? claim.sources : []
    if (sources.length === 0) {
      verified = false
      const detail = '未提供经历来源，归为待核对。'
      issue = issue ?? detail
      needsReview.push({
        text: targetText,
        reason: 'missing_source',
        detail,
      })
    } else {
      for (const src of sources) {
        const trimmedQuote = (src.quote ?? '').trim()
        if (!trimmedQuote) {
          verified = false
          const detail = `来源 experiences/${src.id}.md 的摘录为空，无法核验出处。`
          issue = issue ?? detail
          needsReview.push({
            text: targetText,
            reason: 'empty_quote',
            detail,
          })
          continue
        }
        const expText = await readExperience(src.id)
        if (expText === null) {
          verified = false
          const detail = `未找到经历源文件 experiences/${src.id}.md。`
          issue = issue ?? detail
          needsReview.push({
            text: targetText,
            reason: 'missing_source_file',
            detail,
          })
        } else if (!normalizeWhitespace(expText).includes(normalizeWhitespace(trimmedQuote))) {
          verified = false
          const detail = `在 experiences/${src.id}.md 中未找到摘录：“${src.quote}”。`
          issue = issue ?? detail
          needsReview.push({
            text: targetText,
            reason: 'quote_not_found',
            detail,
          })
        }
      }
    }

    const invalid = claimIssues(claim, records, active)
    if (invalid.length) {
      verified = false
      const detail = `事实待核 ${invalid.map(p => `${p.id}@${p.revision}`).join(', ')}`
      issue ??= detail
      needsReview.push({ text: targetText, reason: 'stale_fact', detail })
    }
    const resolvedClaim: ResolvedEvidenceClaim = {
      ...(claim.supports && { supports: claim.supports }),
      ...(claim.expression && { expression: claim.expression }),
      ...(claim.reason && { reason: claim.reason }),
      text: targetText,
      ...(pointer !== undefined ? { pointer } : {}),
      ...(claim.itemName !== undefined ? { itemName: claim.itemName } : {}),
      ...(claim.sectionId !== undefined ? { sectionId: claim.sectionId } : {}),
      sources,
      verified,
      ...(issue !== undefined ? { issue } : {}),
    }
    claimsOut.push(resolvedClaim)
  }

  // A valid file hash says nothing about bullets omitted from the request.
  const covered = new Set(claimsOut.map((claim) => claim.pointer))
  for (const bullet of visibleBullets) {
    if (covered.has(bullet.pointer)) continue
    needsReview.push({
      text: bullet.text,
      reason: 'missing_claim',
      candidates: [bullet.pointer],
      detail: '此要点缺少唯一对应的陈述，请补充原句与经历摘录。',
    })
  }

  const evidence: EvidenceFile = stripUndefinedDeep({
    version: 1 as const,
    resume_sha256: resumeSha256,
    generated_at: new Date().toISOString(),
    claims: claimsOut,
    excluded: input.excluded ?? [],
    needs_review: needsReview,
  })

  return { ok: true, resume_path: resumePath, evidence_path: deriveEvidencePath(resumePath), evidence }
}

export async function validateResumeAndWriteEvidence(
  workspaceRoot: string,
  input: ValidateResumeInput,
): Promise<ValidateResumeResult> {
  return withWorkspaceLock(workspaceRoot, async () => {
    const paths = await ensureCareerWorkspace(workspaceRoot)
    const resumePath = await workspaceFile(workspaceRoot,
      input.resume_path || join(paths.resumesDir, `${requireId(input.job_key)}.resume.yml`))
    resolveWithinWorkspace(paths.resumesDir, resumePath)
    if (!/\.resume\.ya?ml$/.test(resumePath)) throw new Error('简历路径无效')
    if (!(await exists(resumePath))) {
      return { ok: false, resume_path: resumePath, issues: [{ path: '/', message: '未找到简历' }] }
    }
    const stem = basename(resumePath).replace(/\.resume\.ya?ml$/, '')
    if (await exists(join(paths.materialsDir, `${stem}.yml`))) throw new Error('请从选材源稿生成简历')
    const evidencePath = await workspaceFile(workspaceRoot, deriveEvidencePath(resumePath))
    const previous = await readOptional(evidencePath)
    const old = previous ? JSON.parse(previous) as EvidenceFile : null
    const bytes = await readFile(resumePath)
    const result = await buildEvidence(workspaceRoot, resumePath, bytes, {
      ...input, claims: input.claims ?? old?.claims, excluded: input.excluded ?? old?.excluded,
    }, (await readLibrary(workspaceRoot)).records)
    if (!result.ok) return result
    if (old && !input.replace_mappings) {
      const lost = old.claims.some(c => !result.evidence.claims.some(next =>
        next.text === c.text && (!c.supports || next.supports) && (!c.expression || next.expression)))
      if (lost || result.evidence.needs_review.some(r => ['missing_claim', 'ambiguous', 'not_found'].includes(r.reason))) {
        throw new Error('旧映射已保留。完整替换须传 replace_mappings=true')
      }
    }
    if (sha256Hex(await readFile(resumePath)) !== result.evidence.resume_sha256) throw new Error('简历已变更')
    await atomicWriteFile(evidencePath, `${JSON.stringify(result.evidence, null, 2)}\n`)
    return result
  })
}
