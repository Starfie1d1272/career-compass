/**
 * RFC 4180 UTF-8 CSV parser and serializer for `career/jobs/jobs.csv`.
 */

export const JOBS_CSV_HEADERS = [
  'job_key',
  'company',
  'batch',
  'role',
  'location',
  'source_url',
  'verified_at',
  'availability',
  'assessment',
  'stage',
  'followed',
  'deadline',
  'follow_up_on',
  'next_action',
  'cities',
  'excluded_cities',
  'employment',
] as const

export type JobsCsvHeader = (typeof JOBS_CSV_HEADERS)[number]

/**
 * Parse UTF-8 CSV (handles BOM, quoted fields, escaped quotes, CRLF/LF newlines).
 */
export function parseCsvRows(raw: string): string[][] {
  const text = raw.replace(/^\uFEFF/, '')
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        field += ch
      }
    } else if (ch === '"') {
      inQuotes = true
    } else if (ch === ',') {
      row.push(field)
      field = ''
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i++
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else if (ch === '\n') {
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else {
      field += ch
    }
  }

  if (inQuotes) throw new Error('CSV 引号未闭合')
  if (field.length > 0 || row.length > 0) {
    row.push(field)
    rows.push(row)
  }

  return rows.filter((r) => r.some((cell) => cell.length > 0))
}

export function parseCsvObjects(raw: string): Record<string, string>[] {
  return csvObjects(parseCsvRows(raw))
}

export function csvObjects(rows: string[][]): Record<string, string>[] {
  if (rows.length === 0) return []
  const headers = rows[0].map((h) => h.trim())
  return rows.slice(1).map((cells) => {
    const record: Record<string, string> = Object.create(null)
    headers.forEach((header, idx) => {
      if (header) {
        record[header] = cells[idx] ?? ''
      }
    })
    return record
  })
}

export function escapeCsvCell(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replaceAll('"', '""')}"`
  }
  return value
}

export function serializeCsvObjects(
  headers: readonly string[],
  rows: readonly Record<string, string>[],
): string {
  const lines = [headers.map(escapeCsvCell).join(',')]
  for (const row of rows) {
    lines.push(headers.map((h) => escapeCsvCell(row[h] ?? '')).join(','))
  }
  return `${lines.join('\n')}\n`
}
