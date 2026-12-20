/**
 * Resume Schema v1.0 — adapted from career-bank (MIT, commit 8756e38).
 *
 * Keeps direct compatibility with existing v1.0 YAML files while adding
 * structured parse + validation errors with line/field diagnostics.
 */
import { parseDocument, YAMLParseError } from 'yaml'

export interface SchemaVersion {
  version: '1.0'
  generator?: string
}

export interface DocumentMeta {
  title?: string
  language: 'en' | 'zh-hans' | 'zh-hant-hk' | 'zh-hant-tw' | 'es' | 'fr' | 'no'
  createdAt?: string
  updatedAt?: string
}

export interface Profile {
  id?: string
  network: string
  url: string
  username: string
}

export interface Basics {
  name: string
  headline?: string
  phone?: string
  email?: string
  url?: string
  photo?: string
  summary?: string[] | string
  profiles?: Profile[]
}

export interface WorkItem {
  id?: string
  visible?: boolean
  name: string
  position: string
  startDate: string
  endDate?: string
  summary?: string[]
  keywords?: string[]
  priority?: number
  keepWithNext?: boolean
}

export interface EducationItem {
  id?: string
  visible?: boolean
  institution: string
  degree: string
  area: string
  startDate: string
  endDate?: string
  summary?: string[]
  priority?: number
}

export interface ProjectItem {
  id?: string
  visible?: boolean
  name: string
  description?: string
  startDate: string
  endDate?: string
  summary?: string[]
  keywords?: string[]
  priority?: number
  keepWithNext?: boolean
}

export interface SkillItem {
  id?: string
  visible?: boolean
  name: string
  level?: string
  keywords: string[]
}

export interface CertificateItem {
  id?: string
  visible?: boolean
  name: string
  issuer: string
  date: string
}

export interface LanguageItem {
  id?: string
  language: string
  fluency: string
}

export interface InterestItem {
  id?: string
  name: string
  keywords: string[]
}

export interface AwardItem {
  id?: string
  visible?: boolean
  name: string
  awarder: string
  date: string
  summary?: string[]
  priority?: number
}

export interface WorkSection {
  id: string
  type: 'work'
  title?: string
  visible?: boolean
  items: WorkItem[]
}

export interface EducationSection {
  id: string
  type: 'education'
  title?: string
  visible?: boolean
  items: EducationItem[]
}

export interface ProjectsSection {
  id: string
  type: 'projects'
  title?: string
  visible?: boolean
  items: ProjectItem[]
}

export interface SkillsSection {
  id: string
  type: 'skills'
  title?: string
  visible?: boolean
  items: SkillItem[]
}

export interface CertificatesSection {
  id: string
  type: 'certificates'
  title?: string
  visible?: boolean
  items: CertificateItem[]
}

export interface LanguagesAndInterestsSection {
  id: string
  type: 'langAndInterests'
  title?: string
  visible?: boolean
  languages: LanguageItem[]
  interests: InterestItem[]
}

export interface AwardsSection {
  id: string
  type: 'awards'
  title?: string
  visible?: boolean
  items: AwardItem[]
}

export type Section =
  | WorkSection
  | EducationSection
  | ProjectsSection
  | SkillsSection
  | CertificatesSection
  | LanguagesAndInterestsSection
  | AwardsSection

export interface LayoutConfig {
  template?: string
  page?: {
    margins?: { top?: string; left?: string; right?: string; bottom?: string }
    showPageNumbers?: boolean
  }
  typography?: {
    fontSize?: string
    fontFamily?: string
  }
}

export interface ThemeOverrides {
  colors?: Partial<{
    name: string
    sectionHead: string
    entry: string
    body: string
    meta: string
    subtle: string
    rule: string
  }>
  spacing?: Partial<{
    sectionGap: number
    entryGap: number
    lineHeight: number
  }>
}

export interface ResumeDocument {
  schema: SchemaVersion
  document: DocumentMeta
  basics: Basics
  profiles?: Profile[]
  sections: Section[]
  order?: string[]
  layout?: LayoutConfig
  themeOverrides?: ThemeOverrides
}

export interface ResumeParseIssue {
  readonly path: string
  readonly message: string
  readonly line?: number
}

export type ResumeParseResult =
  | { readonly ok: true; readonly document: ResumeDocument }
  | { readonly ok: false; readonly issues: readonly ResumeParseIssue[] }

const VALID_SECTION_TYPES = new Set([
  'work',
  'education',
  'projects',
  'skills',
  'certificates',
  'langAndInterests',
  'awards',
])

const VALID_LANGUAGES = new Set([
  'en',
  'zh-hans',
  'zh-hant-hk',
  'zh-hant-tw',
  'es',
  'fr',
  'no',
])

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function validateResumeDocument(data: unknown): ResumeParseResult {
  const issues: ResumeParseIssue[] = []
  if (!isRecord(data)) {
    return {
      ok: false,
      issues: [{ path: '/', message: '简历 YAML 根节点必须是对象 (mapping)。' }],
    }
  }

  const schema = data.schema
  if (!isRecord(schema) || String(schema.version) !== '1.0') {
    issues.push({ path: '/schema/version', message: '缺少或不支持 schema.version（仅支持 "1.0"）。' })
  }

  const docMeta = data.document
  if (!isRecord(docMeta) || typeof docMeta.language !== 'string' || !VALID_LANGUAGES.has(docMeta.language)) {
    issues.push({
      path: '/document/language',
      message: '缺少或不支持 document.language（例如 "zh-hans" 或 "en"）。',
    })
  }

  const basics = data.basics
  if (!isRecord(basics) || typeof basics.name !== 'string' || !basics.name.trim()) {
    issues.push({ path: '/basics/name', message: '缺少必填字段 basics.name。' })
  } else if (basics.summary !== undefined && typeof basics.summary !== 'string' && !Array.isArray(basics.summary)) {
    issues.push({ path: '/basics/summary', message: 'basics.summary 必须是字符串或字符串数组。' })
  }

  const sections = data.sections
  if (!Array.isArray(sections)) {
    issues.push({ path: '/sections', message: '缺少必填数组 sections。' })
  } else {
    sections.forEach((sec, si) => {
      if (!isRecord(sec)) {
        issues.push({ path: `/sections/${si}`, message: `sections[${si}] 必须是对象。` })
        return
      }
      if (typeof sec.id !== 'string' || !sec.id.trim()) {
        issues.push({ path: `/sections/${si}/id`, message: `sections[${si}].id 必须是非空字符串。` })
      }
      if (typeof sec.type !== 'string' || !VALID_SECTION_TYPES.has(sec.type)) {
        issues.push({
          path: `/sections/${si}/type`,
          message: `sections[${si}].type 不受支持：${String(sec.type)}。`,
        })
        return
      }
      if (sec.type === 'langAndInterests') {
        if (!Array.isArray(sec.languages) && !Array.isArray(sec.interests)) {
          issues.push({
            path: `/sections/${si}`,
            message: `sections[${si}] (langAndInterests) 需包含 languages 或 interests 数组。`,
          })
        }
      } else if (!Array.isArray(sec.items)) {
        issues.push({
          path: `/sections/${si}/items`,
          message: `sections[${si}].items 必须是数组。`,
        })
      } else {
        sec.items.forEach((item, ii) => {
          if (!isRecord(item)) {
            issues.push({ path: `/sections/${si}/items/${ii}`, message: `items[${ii}] 必须是对象。` })
            return
          }
          if (item.summary !== undefined && !Array.isArray(item.summary)) {
            issues.push({
              path: `/sections/${si}/items/${ii}/summary`,
              message: `summary 必须是字符串数组。`,
            })
          }
        })
      }
    })
  }

  if (issues.length > 0) {
    return { ok: false, issues }
  }

  return { ok: true, document: data as unknown as ResumeDocument }
}

export function parseResumeYaml(rawYaml: string): ResumeParseResult {
  if (!rawYaml.trim()) {
    return { ok: false, issues: [{ path: '/', message: '简历文件为空。' }] }
  }
  const yamlDoc = parseDocument(rawYaml)
  if (yamlDoc.errors.length > 0) {
    return {
      ok: false,
      issues: yamlDoc.errors.map((err: YAMLParseError) => ({
        path: '/',
        message: err.message,
        line: err.linePos?.[0]?.line,
      })),
    }
  }
  return validateResumeDocument(yamlDoc.toJSON())
}
