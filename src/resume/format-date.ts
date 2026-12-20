/**
 * Locale-aware date formatting — adapted from career-bank (MIT, commit 8756e38).
 */
const EN_MONTHS: Record<string, number> = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12,
}

type DateParts = { year: number; month?: number; day?: number }

function parseDateParts(raw: string): DateParts | null {
  if (!raw) return null
  const s = raw.trim()

  const isoMatch = s.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/)
  if (isoMatch) {
    return {
      year: +isoMatch[1],
      month: +isoMatch[2],
      day: isoMatch[3] ? +isoMatch[3] : undefined,
    }
  }

  const zhMatch = s.match(/^(\d{4})年(\d{1,2})月(?:(\d{1,2})[日号])?$/)
  if (zhMatch) {
    return {
      year: +zhMatch[1],
      month: +zhMatch[2],
      day: zhMatch[3] ? +zhMatch[3] : undefined,
    }
  }

  if (/^\d{4}$/.test(s)) return { year: +s }

  const enMatch = s.match(/^([A-Za-z]+)\s+(?:(\d{1,2}),?\s+)?(\d{4})$/)
  if (enMatch) {
    const month = EN_MONTHS[enMatch[1].toLowerCase().slice(0, 3)]
    if (month) {
      return {
        year: +enMatch[3],
        month,
        day: enMatch[2] ? +enMatch[2] : undefined,
      }
    }
  }

  return null
}

export function isChineseLang(lang: string): boolean {
  return lang.startsWith('zh')
}

function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

export function formatDate(raw: unknown, lang: string): string {
  if (raw == null) return ''
  const s = String(raw).trim()
  if (!s) return ''
  if (!isChineseLang(lang)) return s

  const parts = parseDateParts(s)
  if (!parts) return s

  let result = String(parts.year)
  if (parts.month != null) {
    result += '.' + pad2(parts.month)
    if (parts.day != null) {
      result += '.' + pad2(parts.day)
    }
  }
  return result
}

export function formatDateRange(
  start: string | undefined,
  end: string | undefined,
  lang: string,
): string {
  const s = formatDate(start, lang)
  if (!s) return ''

  if (!end) {
    return `${s} – ${isChineseLang(lang) ? '至今' : 'Present'}`
  }

  const e = formatDate(end, lang)
  if (!e || e === s) return s
  return `${s} – ${e}`
}
