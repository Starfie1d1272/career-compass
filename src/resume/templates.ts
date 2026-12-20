/**
 * Resume templates — adapted from career-bank (MIT, commit 8756e38).
 */
export type ResumeTemplateId = 'classic' | 'modern'

export interface ResumeTemplateStyle {
  id: ResumeTemplateId
  label: string
  description: string
  colors: {
    name: string
    sectionHead: string
    entry: string
    body: string
    meta: string
    subtle: string
    rule: string
    ruleLight: string
  }
  header: {
    layout: 'split' | 'stacked'
    nameScale: number
    nameWeight: number
    contactMaxWidth: string
    socialSeparator: string
  }
  section: {
    mode: 'underline' | 'inline-rule'
    uppercase: boolean
    letterSpacing: string
    fontWeight: number
    ruleThickness: number
  }
  entry: {
    titleWeight: number
    subtitleItalic: boolean
    subtitleWeight: number
  }
  keywords: {
    separator: string
  }
  bullet: {
    marker: string
  }
  skill: {
    labelWidth: number
  }
}

const classic: ResumeTemplateStyle = {
  id: 'classic',
  label: 'Classic',
  description:
    'ATS-friendly single-column layout with full-width section rules and compact metadata.',
  colors: {
    name: '#000000',
    sectionHead: '#000000',
    entry: '#111111',
    body: '#333333',
    meta: '#666666',
    subtle: '#999999',
    rule: '#000000',
    ruleLight: '#CCCCCC',
  },
  header: {
    layout: 'split',
    nameScale: 1,
    nameWeight: 700,
    contactMaxWidth: '50%',
    socialSeparator: ' · ',
  },
  section: {
    mode: 'underline',
    uppercase: true,
    letterSpacing: '0.22em',
    fontWeight: 700,
    ruleThickness: 1,
  },
  entry: {
    titleWeight: 600,
    subtitleItalic: true,
    subtitleWeight: 400,
  },
  keywords: {
    separator: ' · ',
  },
  bullet: {
    marker: '•',
  },
  skill: {
    labelWidth: 196,
  },
}

const modern: ResumeTemplateStyle = {
  id: 'modern',
  label: 'Modern',
  description:
    'Restrained product-oriented layout with stacked contact details, stronger hierarchy, and partial section rules.',
  colors: {
    name: '#0F172A',
    sectionHead: '#1E3A5F',
    entry: '#111827',
    body: '#273444',
    meta: '#52606D',
    subtle: '#7B8794',
    rule: '#93A4B8',
    ruleLight: '#D7DEE7',
  },
  header: {
    layout: 'stacked',
    nameScale: 1.08,
    nameWeight: 750,
    contactMaxWidth: '100%',
    socialSeparator: '  ·  ',
  },
  section: {
    mode: 'inline-rule',
    uppercase: false,
    letterSpacing: '0.06em',
    fontWeight: 700,
    ruleThickness: 1,
  },
  entry: {
    titleWeight: 700,
    subtitleItalic: false,
    subtitleWeight: 500,
  },
  keywords: {
    separator: ' · ',
  },
  bullet: {
    marker: '–',
  },
  skill: {
    labelWidth: 176,
  },
}

export const RESUME_TEMPLATES: Record<ResumeTemplateId, ResumeTemplateStyle> = {
  classic,
  modern,
}

export function resolveResumeTemplateId(raw: string | undefined | null): ResumeTemplateId {
  const value = raw?.trim().toLowerCase()
  if (value === 'modern' || value === 'product') return 'modern'
  if (
    value === 'classic' ||
    value === 'jake' ||
    value === 'corporate' ||
    value === 'engineering'
  ) {
    return 'classic'
  }
  return 'modern'
}

export function getResumeTemplate(id: ResumeTemplateId | undefined): ResumeTemplateStyle {
  return RESUME_TEMPLATES[id ?? 'modern']
}
