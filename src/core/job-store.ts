import { JOBS_CSV_HEADERS, csvObjects, parseCsvRows, serializeCsvObjects } from './csv.ts'
import { atomicWriteFile, readOptional, requireId, workspaceFile } from './io.ts'
import { jobFromCsvRow, jobToCsvRow, type JobRecord } from './job-types.ts'

async function readTable(root: string) {
  const path = await workspaceFile(root, 'career/jobs/jobs.csv')
  const rows = parseCsvRows(await readOptional(path) ?? '')
  const headers = rows[0]?.map(s => s.trim()) ?? []
  if (rows.length && (!headers.includes('job_key') || headers.includes('') || new Set(headers).size !== headers.length ||
    rows.some(row => row.length > headers.length))) throw new Error('岗位索引列异常')
  const table = csvObjects(rows)
  const seen = new Set<string>()
  const jobs = table.map(row => {
    const job = jobFromCsvRow(row)
    const id = requireId(job.job_key)
    if (seen.has(id)) throw new Error(`重复岗位标识 ${id}`)
    seen.add(id)
    for (const field of ['stage', 'availability', 'employment'] as const) {
      const cell = row[field]?.trim().toLowerCase()
      if (cell && job[field] !== cell) throw new Error(`岗位字段无效 ${id} · ${field}`)
    }
    return job
  })
  return { path, headers, table, jobs }
}

export async function readJobs(root: string): Promise<JobRecord[]> {
  return (await readTable(root)).jobs
}

export async function writeJobsUnlocked(root: string, jobs: readonly JobRecord[]) {
  const { path, headers, table } = await readTable(root)
  const existing = new Map(table.map(row => [row.job_key.trim(), row]))
  const known = new Set<string>(JOBS_CSV_HEADERS)
  const columns = [...JOBS_CSV_HEADERS, ...headers.filter(field => !known.has(field))]
  const rows = jobs.map(job => ({ ...existing.get(job.job_key), ...jobToCsvRow(job) }))
  await atomicWriteFile(path, serializeCsvObjects(columns, rows))
}
