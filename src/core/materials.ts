import { parse, parseDocument, stringify } from 'yaml'
import { isDeepStrictEqual } from 'node:util'
import { readFile } from 'node:fs/promises'
import {
  buildEvidence, claimIssues, normalizeWhitespace, sha256Hex, type EvidenceClaimInput,
  type EvidenceFile, type ExcludedClaimInput, type ResolvedEvidenceClaim,
} from './evidence.ts'
import { atomicWriteFile, exists, readOptional, requireId, withWorkspaceLock, workspaceFile } from './io.ts'
import { pinned, readLibrary, resolveKnowledge, validateScope, type Knowledge, type Pin, type Scope } from './knowledge.ts'

export type MaterialKind = 'resume' | 'form'
export interface MaterialPlan {
  version: 1
  job_key?: string
  employment?: Scope['employment']
  focus?: string[]
  reason?: string
  document: Record<string, unknown>
  excluded?: readonly ExcludedClaimInput[]
  rendered?: { source: string; output: string; evidence?: string }
}

export function materialPaths(id: string, kind: MaterialKind) {
  requireId(id)
  if (kind !== 'resume' && kind !== 'form') throw new Error('未知材料类型')
  return kind === 'resume' ? {
    source: `career/materials/${id}.yml`, output: `career/resumes/${id}.resume.yml`, evidence: `career/resumes/${id}.evidence.json`,
  } : {
    source: `career/forms/${id}.yml`, output: `career/forms/${id}.md`, evidence: `career/forms/${id}.evidence.json`,
  }
}

export function planDigest({ rendered: _, ...source }: MaterialPlan) {
  return sha256Hex(JSON.stringify(source))
}

export function parsePlan(raw: string) {
  const plan = parse(raw) as MaterialPlan
  if (plan?.version !== 1 || !plan.document || typeof plan.document !== 'object' ||
    Array.isArray(plan.document)) throw new Error('选材源稿无效')
  if (plan.job_key !== undefined) requireId(plan.job_key)
  if (plan.employment !== undefined) validateScope({ employment: plan.employment })
  if (plan.focus !== undefined && (!Array.isArray(plan.focus) || plan.focus.some(s => typeof s !== 'string'))) {
    throw new Error('选材重点格式无效')
  }
  if (plan.reason !== undefined && typeof plan.reason !== 'string') throw new Error('选材理由格式无效')
  return plan
}

function serialize(value: unknown) {
  return stringify(value, { lineWidth: 0, aliasDuplicateObjects: false })
}

// Claims travel with the text as the author moves or deletes sections. Only
// the final rendered document uses positional pointers.
export function expandPlan(plan: MaterialPlan, kind: MaterialKind, records: Knowledge[]) {
  const scope: Scope = { task: kind === 'form' ? 'fill_form' : 'tailor_resume' }
  if (plan.job_key) scope.job = plan.job_key
  if (plan.employment) scope.employment = plan.employment
  const { active } = resolveKnowledge(records, scope)
  const claims: ResolvedEvidenceClaim[] = []
  const resolveSlot = (value: unknown, pointer: string): unknown => {
    if (Array.isArray(value)) return value.map((v, i) => resolveSlot(v, `${pointer}/${i}`))
    if (!value || typeof value !== 'object') return value
    const slot = value as Record<string, unknown>
    if (slot.use || (typeof slot.text === 'string' && (slot.sources || slot.supports))) {
      const expression = slot.use ? pinned(records, slot.use as Pin) : undefined
      if (slot.use && expression?.kind !== 'expression') throw new Error(`表达不存在 ${pointer}`)
      const text = expression?.text ?? String(slot.text)
      const supports = expression?.supports ?? slot.supports as Pin[] | undefined
      const sources = expression?.sources ?? slot.sources as EvidenceClaimInput['sources'] | undefined ??
        (supports ?? []).flatMap(pin => pinned(records, pin)?.sources ?? [])
      const claim: EvidenceClaimInput = {
        text, sources,
        ...(supports && { supports }),
        ...(expression && { expression: slot.use as Pin }),
        ...(typeof slot.reason === 'string' && { reason: slot.reason }),
        ...(typeof slot.itemName === 'string' && { itemName: slot.itemName }),
        ...(typeof slot.sectionId === 'string' && { sectionId: slot.sectionId }),
      }
      const invalid = claimIssues(claim, records, active)
      if (invalid.length) throw new Error(`事实待核 ${invalid.map(p => p.id).join(', ')}`)
      claims.push({ ...claim, pointer, verified: true })
      return text
    }
    return Object.fromEntries(Object.entries(slot).map(([key, v]) => [key,
      resolveSlot(v, `${pointer}/${key.replaceAll('~', '~0').replaceAll('/', '~1')}`)]))
  }
  const document = resolveSlot(plan.document, '') as Record<string, unknown>
  if (kind === 'form' && Object.values(document).some(v => typeof v !== 'string')) throw new Error('网申字段须为文本')
  return { document, claims, scope }
}

function toSlot(claim: ResolvedEvidenceClaim) {
  const { verified, issue, pointer, expression, ...rest } = claim
  return expression ? { use: expression, ...(claim.reason && { reason: claim.reason }) } : rest
}

export async function captureResume(root: string, id: string, jobKey?: string) {
  const paths = materialPaths(id, 'resume')
  const source = await workspaceFile(root, paths.source)
  if (await exists(source)) throw new Error(`已有源稿 ${id}`)
  const raw = await readFile(await workspaceFile(root, paths.output), 'utf8')
  const sidecar = await readFile(await workspaceFile(root, paths.evidence), 'utf8')
  const evidence = JSON.parse(sidecar) as EvidenceFile
  if (sha256Hex(raw) !== evidence.resume_sha256 || evidence.needs_review.length) throw new Error(`证据待核 ${id}`)
  const plan: MaterialPlan = {
    version: 1, ...(jobKey && { job_key: requireId(jobKey) }), document: parse(raw), excluded: evidence.excluded ?? [],
  }
  for (const claim of evidence.claims) {
    if (!claim.verified || !claim.pointer || !/^\/(?:sections\/\d+\/items\/\d+|basics)\/summary(?:\/\d+)?$/.test(claim.pointer)) {
      throw new Error(`陈述待核 ${id}`)
    }
    const parts = claim.pointer.split('/').slice(1)
    const key = parts.pop()!
    const parent = parts.reduce((target, part) => target[part] as Record<string, unknown>, plan.document)
    if (parent[key] !== claim.text) throw new Error(`陈述已变化 ${claim.pointer}`)
    parent[key] = toSlot(claim)
  }
  const { records } = await readLibrary(root)
  const expanded = expandPlan(parsePlan(serialize(plan)), 'resume', records)
  const replay = await buildEvidence(root, paths.output, Buffer.from(raw),
    { job_key: jobKey ?? id, claims: expanded.claims }, records, expanded.scope)
  if (!isDeepStrictEqual(expanded.document, parse(raw)) || !replay.ok || replay.evidence.needs_review.length ||
    !isDeepStrictEqual([...replay.evidence.claims].sort(byPointer), [...evidence.claims].sort(byPointer))) {
    throw new Error(`选材转换不完整 ${id}`)
  }
  plan.rendered = { source: planDigest(plan), output: sha256Hex(raw), evidence: sha256Hex(sidecar) }
  await atomicWriteFile(source, serialize(plan))
  return paths
}

function byPointer(a: ResolvedEvidenceClaim, b: ResolvedEvidenceClaim) {
  return (a.pointer ?? '').localeCompare(b.pointer ?? '')
}

export async function renderMaterial(root: string, id: string, kind: MaterialKind, preview = false) {
  const paths = materialPaths(id, kind)
  const source = await workspaceFile(root, paths.source)
  const raw = await readFile(source, 'utf8')
  const plan = parsePlan(raw)
  const { records } = await readLibrary(root)
  const { document, claims, scope } = expandPlan(plan, kind, records)
  const output = kind === 'form'
    ? Object.entries(document).map(([name, value]) => `## ${name}\n\n${value}\n`).join('\n')
    : serialize(document)
  let evidence: EvidenceFile
  if (kind === 'resume') {
    const result = await buildEvidence(root, paths.output, Buffer.from(output), {
      job_key: plan.job_key ?? id, claims, excluded: plan.excluded,
    }, records, scope)
    if (!result.ok) throw new Error(JSON.stringify(result.issues))
    if (result.evidence.needs_review.length) throw new Error(JSON.stringify(result.evidence.needs_review))
    evidence = result.evidence
  } else {
    for (const claim of claims) {
      for (const src of claim.sources) {
        const text = await readOptional(await workspaceFile(root, `career/experiences/${requireId(src.id)}.md`))
        if (!text || !src.quote.trim() || !normalizeWhitespace(text).includes(normalizeWhitespace(src.quote))) {
          throw new Error(`引文失配 ${src.id}`)
        }
      }
    }
    evidence = { version: 1, resume_sha256: sha256Hex(output), generated_at: new Date().toISOString(), claims, needs_review: [] }
  }
  const digest = planDigest(plan)
  const sidecar = `${JSON.stringify({ ...evidence, plan_sha256: digest }, null, 2)}\n`
  if (preview) return { ...paths, text: output, claims }
  const target = await workspaceFile(root, paths.output)
  const mapping = await workspaceFile(root, paths.evidence)
  const old = await readOptional(target)
  const oldSide = await readOptional(mapping)
  const unchanged = oldSide !== undefined &&
    isDeepStrictEqual({ ...JSON.parse(oldSide), generated_at: null }, { ...JSON.parse(sidecar), generated_at: null })
  if ((old !== undefined && old !== output && sha256Hex(old) !== plan.rendered?.output) ||
      (oldSide !== undefined && !unchanged && sha256Hex(oldSide) !== plan.rendered?.evidence)) {
    throw new Error(`生成稿有手工改动 ${id}`)
  }
  if (await readFile(source, 'utf8') !== raw) throw new Error('选材源稿已变化')
  const rendered = { source: digest, output: sha256Hex(output), evidence: sha256Hex(unchanged ? oldSide : sidecar) }
  const yaml = parseDocument(raw)
  yaml.set('rendered', rendered)
  const next = yaml.toString({ lineWidth: 0 })
  if (planDigest(parsePlan(next)) !== digest) throw new Error('选材源稿无法无损更新')
  if (output !== old) await atomicWriteFile(target, output)
  if (!unchanged) await atomicWriteFile(mapping, sidecar)
  if (!isDeepStrictEqual(rendered, plan.rendered)) await atomicWriteFile(source, next)
  return { ...paths, claims: claims.length, sha256: rendered.output }
}

export function materialCommand(root: string, input: {
  action: 'capture' | 'render' | 'preview'; id: string; kind: MaterialKind; job_key?: string
}) {
  const { action, kind, id, job_key } = input
  if (action === 'preview') return renderMaterial(root, id, kind, true)
  if (action === 'capture' && kind === 'resume') return withWorkspaceLock(root, () => captureResume(root, id, job_key))
  if (action === 'render') return withWorkspaceLock(root, () => renderMaterial(root, id, kind))
  throw new Error('材料操作无效')
}
