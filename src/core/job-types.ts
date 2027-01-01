export type JobAvailability = 'unknown' | 'open' | 'closed'

export type JobStage =
  | 'exploring'
  | 'preparing'
  | 'applied'
  | 'interview'
  | 'offer'
  | 'rejected'
  | 'withdrawn'

export const TERMINAL_STAGES: ReadonlySet<JobStage> = new Set([
  'offer',
  'rejected',
  'withdrawn',
])

export const STAGE_RANK: Record<JobStage, number> = {
  exploring: 0,
  preparing: 1,
  applied: 2,
  interview: 3,
  offer: 4,
  rejected: 4,
  withdrawn: 4,
}

export interface JobRecord {
  job_key: string
  company: string
  batch: string
  role: string
  location: string
  cities?: string[]
  excluded_cities?: string[]
  employment?: 'internship' | 'full_time'
  source_url: string
  verified_at: string
  availability: JobAvailability
  assessment: string
  stage: JobStage
  followed: boolean
  deadline: string
  follow_up_on: string
  next_action: string
}

const VALID_AVAILABILITIES = new Set<JobAvailability>(['unknown', 'open', 'closed'])
const VALID_STAGES = new Set<JobStage>([
  'exploring',
  'preparing',
  'applied',
  'interview',
  'offer',
  'rejected',
  'withdrawn',
])

export function jobFromCsvRow(row: Record<string, string>): JobRecord {
  const availRaw = (row.availability ?? '').trim().toLowerCase() as JobAvailability
  const stageRaw = (row.stage ?? '').trim().toLowerCase() as JobStage
  const followedRaw = (row.followed ?? '').trim().toLowerCase()
  return {
    job_key: (row.job_key ?? '').trim(),
    company: (row.company ?? '').trim(),
    batch: (row.batch ?? '').trim(),
    role: (row.role ?? '').trim(),
    ...(row.cities ? { cities: row.cities.split('|').map(c => c.trim()) } : {}),
    ...(row.excluded_cities ? { excluded_cities: row.excluded_cities.split('|').map(c => c.trim()) } : {}),
    ...(row.employment === 'internship' || row.employment === 'full_time' ? { employment: row.employment } : {}),
    location: (row.location ?? '').trim(),
    source_url: (row.source_url ?? '').trim(),
    verified_at: (row.verified_at ?? '').trim(),
    availability: VALID_AVAILABILITIES.has(availRaw) ? availRaw : 'unknown',
    assessment: (row.assessment ?? '').trim(),
    stage: VALID_STAGES.has(stageRaw) ? stageRaw : 'exploring',
    followed: followedRaw === 'true' || followedRaw === '1' || followedRaw === 'yes',
    deadline: (row.deadline ?? '').trim(),
    follow_up_on: (row.follow_up_on ?? '').trim(),
    next_action: (row.next_action ?? '').trim(),
  }
}

export function jobToCsvRow(job: JobRecord): Record<string, string> {
  return {
    job_key: job.job_key,
    company: job.company,
    batch: job.batch,
    role: job.role,
    location: job.location,
    cities: job.cities?.join('|') ?? '',
    excluded_cities: job.excluded_cities?.join('|') ?? '',
    employment: job.employment ?? '',
    source_url: job.source_url,
    verified_at: job.verified_at,
    availability: job.availability,
    assessment: job.assessment,
    stage: job.stage,
    followed: job.followed ? 'true' : 'false',
    deadline: job.deadline,
    follow_up_on: job.follow_up_on,
    next_action: job.next_action,
  }
}
