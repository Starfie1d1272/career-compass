/**
 * Compiler: ResumeDocument (v1.0) → RenderModel with raw-index JSON Pointers.
 * Adapted from career-bank (MIT, commit 8756e38).
 */
import type { ResumeDocument, Section } from './schema.ts'
import type { RenderBullet, RenderModel, RenderSection } from './models.ts'
import { makeBasicsSummaryPointer, makeBulletPointer } from './pointers.ts'
import { resolveResumeTemplateId } from './templates.ts'

function getFontFamily(doc: ResumeDocument, langOverride?: string): string {
  const lang = langOverride ?? doc.document.language
  if (
    lang === 'zh-hans' ||
    lang === 'zh-hant-hk' ||
    lang === 'zh-hant-tw' ||
    lang.startsWith('zh')
  ) {
    return "'Noto Sans SC', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
  }
  return "'Inter', system-ui, -apple-system, sans-serif"
}

function getDefaultSectionTitle(section: Section, lang: string): string {
  const isZH = lang.startsWith('zh')
  switch (section.type) {
    case 'work':
      return isZH ? '工作经历' : 'Experience'
    case 'education':
      return isZH ? '教育背景' : 'Education'
    case 'projects':
      return isZH ? '项目经历' : 'Projects'
    case 'skills':
      return isZH ? '技术技能' : 'Skills'
    case 'certificates':
      return isZH ? '证书资质' : 'Certifications'
    case 'langAndInterests':
      return isZH ? '语言与兴趣' : 'Languages & Interests'
    case 'awards':
      return isZH ? '获奖荣誉' : 'Awards'
  }
}

function buildBulletItems(
  summary: readonly string[] | undefined,
  rawSectionIndex: number,
  rawItemIndex: number,
): RenderBullet[] {
  if (!Array.isArray(summary)) return []
  return summary.map((text, rawBulletIndex) => ({
    text,
    pointer: makeBulletPointer(rawSectionIndex, rawItemIndex, rawBulletIndex),
  }))
}

function compileSection(
  section: Section,
  rawSectionIndex: number,
  lang: string,
): RenderSection | null {
  if (section.visible === false) return null
  const title = section.title ?? getDefaultSectionTitle(section, lang)

  switch (section.type) {
    case 'work': {
      const entries = section.items
        .map((item, rawItemIndex) => ({ item, rawItemIndex }))
        .filter(({ item }) => item.visible !== false)
        .map(({ item, rawItemIndex }) => {
          const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex)
          return {
            id: item.id ?? `work-${rawItemIndex}`,
            title: item.name,
            subtitle: item.position,
            startDate: item.startDate,
            endDate: item.endDate,
            bullets: bulletItems.map((b) => b.text),
            bulletItems,
            keywords: item.keywords ?? [],
          }
        })
      return { id: section.id, title, variant: 'entries', gap: 9, entries }
    }

    case 'education': {
      const entries = section.items
        .map((item, rawItemIndex) => ({ item, rawItemIndex }))
        .filter(({ item }) => item.visible !== false)
        .map(({ item, rawItemIndex }) => {
          const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex)
          return {
            id: item.id ?? `edu-${rawItemIndex}`,
            title: item.institution,
            subtitle: `${item.degree} · ${item.area}`,
            startDate: item.startDate,
            endDate: item.endDate,
            bullets: bulletItems.map((b) => b.text),
            bulletItems,
            keywords: [],
          }
        })
      return { id: section.id, title, variant: 'entries', gap: 6, entries }
    }

    case 'projects': {
      const entries = section.items
        .map((item, rawItemIndex) => ({ item, rawItemIndex }))
        .filter(({ item }) => item.visible !== false)
        .map(({ item, rawItemIndex }) => {
          const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex)
          return {
            id: item.id ?? `proj-${rawItemIndex}`,
            title: item.name,
            subtitle: item.description ?? '',
            startDate: item.startDate,
            endDate: item.endDate,
            bullets: bulletItems.map((b) => b.text),
            bulletItems,
            keywords: item.keywords ?? [],
          }
        })
      return { id: section.id, title, variant: 'entries', gap: 9, entries }
    }

    case 'skills': {
      const skills = section.items
        .map((item, rawItemIndex) => ({ item, rawItemIndex }))
        .filter(({ item }) => item.visible !== false)
        .map(({ item, rawItemIndex }) => ({
          id: item.id ?? `skill-${rawItemIndex}`,
          name: item.name,
          level: item.level ?? '',
          keywords: item.keywords ?? [],
        }))
      return { id: section.id, title, variant: 'skills', skills }
    }

    case 'certificates': {
      const certificates = section.items
        .map((item, rawItemIndex) => ({ item, rawItemIndex }))
        .filter(({ item }) => item.visible !== false)
        .map(({ item, rawItemIndex }) => ({
          id: item.id ?? `cert-${rawItemIndex}`,
          name: item.name,
          issuer: item.issuer,
          date: item.date,
        }))
      return { id: section.id, title, variant: 'certificates', certificates }
    }

    case 'awards': {
      const awards = section.items
        .map((item, rawItemIndex) => ({ item, rawItemIndex }))
        .filter(({ item }) => item.visible !== false)
        .map(({ item, rawItemIndex }) => {
          const bulletItems = buildBulletItems(item.summary, rawSectionIndex, rawItemIndex)
          return {
            id: item.id ?? `award-${rawItemIndex}`,
            name: item.name,
            awarder: item.awarder,
            date: item.date,
            bullets: bulletItems.map((b) => b.text),
            bulletItems,
          }
        })
      return { id: section.id, title, variant: 'awards', awards }
    }

    case 'langAndInterests': {
      const rows = [
        ...(section.languages ?? []).map((langItem, idx) => ({
          id: langItem.id ?? `lang-${idx}`,
          label: langItem.language,
          value: langItem.fluency,
        })),
        ...(section.interests ?? []).map((interest, idx) => ({
          id: interest.id ?? `interest-${idx}`,
          label: interest.name,
          value: (interest.keywords ?? []).join(' · '),
        })),
      ]
      return { id: section.id, title, variant: 'langAndInterests', rows }
    }
  }
}

export function compileResumeDocument(doc: ResumeDocument): RenderModel {
  const lang = doc.document.language
  const templateId = resolveResumeTemplateId(doc.layout?.template)
  const fontFamily = doc.layout?.typography?.fontFamily ?? getFontFamily(doc, lang)

  const summaryItems: RenderBullet[] = Array.isArray(doc.basics.summary)
    ? doc.basics.summary.map((text, idx) => ({
        text,
        pointer: makeBasicsSummaryPointer(idx),
      }))
    : typeof doc.basics.summary === 'string' && doc.basics.summary.length > 0
      ? [{ text: doc.basics.summary, pointer: '/basics/summary' }]
      : []

  const profiles = doc.basics.profiles ?? doc.profiles ?? []
  const contactLinks = [
    ...(doc.basics.email ? [{ label: doc.basics.email, url: `mailto:${doc.basics.email}` }] : []),
    ...(doc.basics.url ? [{ label: doc.basics.url, url: doc.basics.url }] : []),
  ]

  // Attach rawSectionIndex BEFORE filtering visible: false or reordering by doc.order
  const indexedCompiled = doc.sections
    .map((section, rawSectionIndex) => ({
      section,
      rawSectionIndex,
      compiled: compileSection(section, rawSectionIndex, lang),
    }))
    .filter((entry): entry is typeof entry & { compiled: RenderSection } => entry.compiled !== null)

  let orderedSections: RenderSection[]
  if (Array.isArray(doc.order) && doc.order.length > 0) {
    const orderRank = new Map<string, number>()
    doc.order.forEach((key, idx) => {
      if (key !== 'basics') orderRank.set(key, idx)
    })
    orderedSections = [...indexedCompiled]
      .sort((a, b) => {
        const ra = orderRank.get(a.section.id) ?? orderRank.get(a.section.type) ?? Number.MAX_SAFE_INTEGER
        const rb = orderRank.get(b.section.id) ?? orderRank.get(b.section.type) ?? Number.MAX_SAFE_INTEGER
        return ra - rb || a.rawSectionIndex - b.rawSectionIndex
      })
      .map((entry) => entry.compiled)
  } else {
    orderedSections = indexedCompiled.map((entry) => entry.compiled)
  }

  return {
    lang,
    templateId,
    documentTitle: doc.document.title,
    fontFamily,
    header: {
      name: doc.basics.name,
      photo: doc.basics.photo,
      headline: doc.basics.headline ?? '',
      contactLine1: doc.basics.phone ?? '',
      contactLine2: doc.basics.email ?? '',
      contactLinks,
      summary: summaryItems.map((b) => b.text),
      summaryItems,
      socialLinks: profiles.map((p) => ({
        label: p.username || p.network,
        url: p.url,
      })),
    },
    sections: orderedSections,
  }
}
