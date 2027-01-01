import type { JobRecord } from './job-types.ts'

export type JdKind = 'original' | 'summary' | 'unknown'
export const JD_LABELS = { original: '招聘原文', summary: '要点转述', unknown: '来源待核' }

export interface JobDescription {
  kind: JdKind
  text: string
  date: string
  rules?: string
}

const fields: Record<string, keyof JobRecord> = {
  批次: 'batch', 地点: 'location', 来源链接: 'source_url', 上次核验日: 'verified_at',
}

export function dossierField(markdown: string, label: string) {
  const header = markdown.split(/^## (?!基本信息)/m, 1)[0]
  return header.match(new RegExp(`^- ${label}[:：][ \\t]*(.+)$`, 'm'))?.[1].trim() ?? ''
}

export function metadataDrift(job: JobRecord, markdown: string) {
  return Object.entries(fields).flatMap(([label, key]) => {
    const old = dossierField(markdown, label)
    return old && old !== job[key] ? [{ label, old, current: job[key] }] : []
  })
}

// CSV owns the live fields. Retain legacy values as a labelled observation,
// including discrepancies, so the conversion never chooses a new value by date.
export function separateHistory(markdown: string) {
  const header = markdown.split(/^## (?!基本信息)/m, 1)[0]
  const old: string[] = []
  const cleaned = header.replace(/^- (批次|地点|来源链接|上次核验日)[:：].*$(?:\r?\n)?/gm, line => {
    old.push(line.trim())
    return ''
  })
  if (!old.length) return markdown
  return `${cleaned}${markdown.slice(header.length).trimEnd()}\n\n## 建档记录（历史）\n${old.join('\n')}\n`
}

const marker = /^## JD · (招聘原文|要点转述|来源待核) · ([^\n]+)\r?\n([\s\S]*?)^<!-- end:jd -->/gm

function readJobText(md: string): JobDescription {
  const current = Array.from(md.matchAll(marker)).at(-1)
  if (current) {
    const kind = current[1] === '招聘原文' ? 'original' : current[1] === '要点转述' ? 'summary' : 'unknown'
    return { kind, text: current[3].trim(), date: current[2].trim() === '待核' ? '' : current[2].trim() }
  }
  // Snapshots written by snapshotDescription use the same labels without the live marker.
  const snapshot = md.match(/^## (招聘原文|要点转述|来源待核)[ \t]*\r?\n(\d{4}-\d\d-\d\d)?[ \t]*\r?\n([\s\S]*?)(?=^## 当批规则与门槛[ \t]*$|(?![\s\S]))/m)
  if (snapshot) {
    const kind = snapshot[1] === '招聘原文' ? 'original' : snapshot[1] === '要点转述' ? 'summary' : 'unknown'
    return { kind, date: snapshot[2] || '', text: snapshot[3].trim() }
  }
  const sections = md.split(/^##\s+(?=\S)/m).slice(1)
  const updated = md.split(/^### 更新的 JD 原文[^\n]*\n/m)
  const bodies = updated.length > 1
    ? [updated.at(-1)!.split(/^#{2,3} /m)[0]]
    : sections.filter(s => /^(?:JD 原文|招聘资料留档|职位描述|职位要求|工作职责|任职要求|职位简介|职位吸引点)\s*(?:\n|$)/.test(s))
      .map(s => s.slice(s.indexOf('\n') + 1))
  const content = bodies.join('\n').trim()
  const date = content.match(/^> 来源日期[:：]\s*(\d{4}-\d\d-\d\d)/m)?.[1] ?? ''
  const text = content.replace(/^> 来源日期[:：].*$/gm, '').trim()
  // Do not infer verbatim status from an old heading.
  const kind = /归纳|转述|非逐字|摘要|概述/.test(text.slice(0, 100)) ? 'summary' : 'unknown'
  return { kind, text: /^待补充/.test(text) ? '' : text, date }
}

const ruleHeader = /^## 当批规则与门槛[ \t]*\r?$/gm

export function readDescription(md: string): JobDescription {
  const jd = readJobText(md)
  const rules = md.replace(marker, '').split(ruleHeader).slice(1).at(-1)?.split(/^## /m)[0].trim()
  return rules ? { ...jd, rules } : jd
}

// Move the previous heading into history even when a new batch has no known rules.
export function updateRules(md: string, rules: string | undefined, batchChanged: boolean) {
  const text = rules?.trim()
  if (!batchChanged && (!text || readDescription(md).rules === text)) return md
  const past = md.replace(new RegExp(`${marker.source}|${ruleHeader.source}`, 'gm'),
    section => section.startsWith('## JD · ') ? section : '## 历史规则')
  return text ? `${past.trimEnd()}\n\n## 当批规则与门槛\n${text}\n` : past
}

export function appendDescription(md: string, jd: JobDescription) {
  const current = readDescription(md)
  if (current.text === jd.text && current.kind === jd.kind && current.date === jd.date) return md
  if (!Object.hasOwn(JD_LABELS, jd.kind) || /[\r\n]/.test(jd.date) || jd.text.includes('<!-- end:jd -->')) {
    throw new Error('JD 格式无效')
  }
  return `${md.trimEnd()}\n\n## JD · ${JD_LABELS[jd.kind]} · ${jd.date || '待核'}\n${jd.text}\n<!-- end:jd -->\n`
}

export function dossierSummary(markdown: string) {
  const jd = readDescription(markdown)
  const cleaned = jd.text.replace(/^>.*$/gm, '').replace(/\s+/g, ' ').trim()
  return {
    department: dossierField(markdown, '部门/团队'),
    channel: dossierField(markdown, '投递渠道'),
    channelSource: dossierField(markdown, '渠道出处'),
    jdKind: jd.kind, rules: jd.rules,
    jdExcerpt: cleaned.length > 180 ? `${cleaned.slice(0, 180)}…` : cleaned,
  }
}

export function snapshotDescription(job: JobRecord, md: string) {
  const jd = readDescription(md)
  const rules = jd.rules
  return [
    `# ${job.company} · ${job.role}`,
    ...Object.entries(fields).map(([label, key]) => `- ${label}: ${job[key] || '待核'}`),
    '', `## ${JD_LABELS[jd.kind]}`, jd.date, jd.text,
    ...(rules ? ['', '## 当批规则与门槛', rules] : []), '',
  ].join('\n')
}

export function normalizeCity(s: string) {
  return s.trim().replace(/市$/, '')
}

export function locationOptions(raw: string) {
  const exclude: string[] = []
  const split = (s: string) => s.split(/[、，,；;\/|\s]+/).map(normalizeCity).filter(Boolean)
  const included = raw.replace(/(?:不含|不包括|排除|除外|不支持|不在|不考虑)\s*([^）)；;]+)/g, (_, list: string) => {
    exclude.push(...split(list))
    return ' '
  }).replace(/[（()）]|亦含|可选[:：]?/g, ' ')
  return { cities: split(included).filter(city => !exclude.includes(city)), excluded_cities: exclude }
}

export function jobCities(job: JobRecord) {
  const parsed = locationOptions(job.location)
  const forbidden = new Set([...(job.excluded_cities ?? []), ...parsed.excluded_cities].map(normalizeCity))
  return (job.cities ?? parsed.cities).map(normalizeCity).filter(c => c && !forbidden.has(c))
}
