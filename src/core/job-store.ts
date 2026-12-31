import { readFile } from 'node:fs/promises'
import { JOBS_CSV_HEADERS, parseCsvObjects, serializeCsvObjects } from './csv.ts'
import { atomicWriteFile, exists, workspaceFile } from './io.ts'
import { jobFromCsvRow, jobToCsvRow, type JobRecord } from './job-types.ts'

export async function readJobs(workspaceRoot: string): Promise<JobRecord[]> {
  const jobsCsvPath = await workspaceFile(workspaceRoot, 'career/jobs/jobs.csv')
  if (!(await exists(jobsCsvPath))) return []
  const raw = await readFile(jobsCsvPath, 'utf8')
  return parseCsvObjects(raw).map(jobFromCsvRow).filter((j) => j.job_key.length > 0)
}

export async function writeJobsUnlocked(
  workspaceRoot: string,
  jobs: readonly JobRecord[],
): Promise<void> {
  const jobsCsvPath = await workspaceFile(workspaceRoot, 'career/jobs/jobs.csv')
  const csv = serializeCsvObjects(
    JOBS_CSV_HEADERS,
    jobs.map(jobToCsvRow),
  )
  await atomicWriteFile(jobsCsvPath, csv)
}
