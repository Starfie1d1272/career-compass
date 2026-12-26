import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { basename, dirname, join } from 'node:path'
import { enumerateVisibleBullets, parseResumeYaml } from '../resume/index.ts'
import {
  atomicWriteFile,
  careerPaths,
  ensureCareerWorkspace,
  exists,
  resolveWithinWorkspace,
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
  readonly verified: boolean
  readonly issue?: string
}

export type EvidenceNeedsReviewReason =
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

/**
 * Read the saved YAML bytes once, compute `resume_sha256`, validate schema,
 * locate visible bullets by raw JSON Pointer (shared with compiler), check
 * non-empty source quotes in `career/experiences/<id>.md`, and atomically
 * write sibling `.evidence.json`. Returns pure JSON with no `undefined` keys.
 */
export async function validateResumeAndWriteEvidence(
  workspaceRoot: string,
  input: ValidateResumeInput,
): Promise<ValidateResumeResult> {
  return withWorkspaceLock(workspaceRoot, async () => {
    const paths = await ensureCareerWorkspace(workspaceRoot)
    const resumePath = input.resume_path
      ? resolveWithinWorkspace(workspaceRoot, input.resume_path)
      : resolveWithinWorkspace(workspaceRoot, join('career', 'resumes', `${input.job_key}.resume.yml`))

    if (!(await exists(resumePath))) {
      return stripUndefinedDeep({
        ok: false as const,
        resume_path: resumePath,
        issues: [{ path: '/', message: `未找到简历文件：${resumePath}` }],
      })
    }

    // Read raw bytes once so sha256 matches the exact bytes parsed
    const rawBytes = await readFile(resumePath)
    const resumeSha256 = sha256Hex(rawBytes)
    const rawYaml = rawBytes.toString('utf8')

    const parsed = parseResumeYaml(rawYaml)
    if (!parsed.ok) {
      return stripUndefinedDeep({ ok: false as const, resume_path: resumePath, issues: parsed.issues })
    }

    const visibleBullets = enumerateVisibleBullets(parsed.document)
    const claimsOut: ResolvedEvidenceClaim[] = []
    const needsReview: EvidenceNeedsReviewItem[] = []
    const experienceCache = new Map<string, string | null>()

    const readExperience = async (id: string): Promise<string | null> => {
      if (experienceCache.has(id)) return experienceCache.get(id) ?? null
      let expPath: string
      try {
        expPath = resolveWithinWorkspace(careerPaths(workspaceRoot).experiencesDir, `${id}.md`)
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

      const resolvedClaim: ResolvedEvidenceClaim = {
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

    const evidencePath = deriveEvidencePath(resumePath)
    await atomicWriteFile(evidencePath, `${JSON.stringify(evidence, null, 2)}\n`)

    return stripUndefinedDeep({
      ok: true as const,
      resume_path: resumePath,
      evidence_path: evidencePath,
      evidence,
    })
  })
}
