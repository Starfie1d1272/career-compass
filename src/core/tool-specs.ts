import { stripUndefinedDeep } from './io.ts'
import {
  updateJobStatus,
  upsertJob,
  type JobAvailability,
  type JobStage,
  type UpsertJobInput,
} from './jobs.ts'
import { recordApplication } from './applications.ts'
import {
  validateResumeAndWriteEvidence,
  type EvidenceClaimInput,
  type ExcludedClaimInput,
} from './evidence.ts'

export interface CoreToolSpec {
  readonly name: string
  readonly description: string
  /** Standard JSON Schema object used by MCP `tools/list`. */
  readonly inputSchema: {
    readonly type: 'object'
    readonly properties: Record<string, unknown>
    readonly required?: readonly string[]
  }
  /** Simplified DSH host parameter schema. */
  readonly dshParameters: Record<string, unknown>
  readonly execute: (workspaceRoot: string, args: Record<string, unknown>) => Promise<unknown>
}

export const CORE_TOOL_SPECS: readonly CoreToolSpec[] = [
  {
    name: 'career_upsert_job',
    description:
      '保存或更新岗位与原文档案到 career/jobs/jobs.csv 及 dossiers/<job_key>.md。按 (company, batch, external_job_id) 或同批次规范化 URL 匹配，同名缺标识时返回 possible_duplicate 而不自动合并；stage="applied" 时统一走归档流程。',
    inputSchema: {
      type: 'object',
      properties: {
        job_key: { type: 'string', description: '可选，已知稳定键。' },
        company: { type: 'string', description: '企业名称。' },
        batch: { type: 'string', description: '招聘批次，如 2027秋招、2027春招、日常实习。' },
        department: { type: 'string', description: '部门或团队。' },
        role: { type: 'string', description: '岗位名称。' },
        location: { type: 'string', description: '工作地点。' },
        source_url: { type: 'string', description: '公开招聘详情页链接（保留岗位 ID 查询参数和 hash 片段）。' },
        external_job_id: { type: 'string', description: '企业官网职位 ID。' },
        verified_at: { type: 'string', description: '成功核实日期 YYYY-MM-DD（失败复查请勿传）。' },
        availability: { type: 'string', enum: ['unknown', 'open', 'closed'], description: '岗位开放状态。' },
        assessment: { type: 'string', description: '简短判断，不打固定匹配分。' },
        stage: {
          type: 'string',
          enum: ['exploring', 'preparing', 'applied', 'interview', 'offer', 'rejected', 'withdrawn'],
          description: '求职进度阶段。',
        },
        followed: { type: 'boolean', description: '是否关注。' },
        deadline: { type: 'string', description: '截止日期 YYYY-MM-DD。' },
        follow_up_on: { type: 'string', description: '跟进日期 YYYY-MM-DD。' },
        next_action: { type: 'string', description: '唯一突出下一步建议。' },
        channel: { type: 'string', description: '投递渠道（官网/内推/邮箱等）。' },
        channel_source: { type: 'string', description: '渠道出处。' },
        referral_entry: { type: 'string', description: '团队公开邮箱或内推入口。' },
        applied_at: { type: 'string', description: '投递日期 YYYY-MM-DD。' },
        jd_text: { type: 'string', description: 'JD 原文或关键段落。' },
        rules: { type: 'string', description: '当批校招规则、志愿互斥与硬条件。' },
        deduction: { type: 'string', description: '日常工作推演与证据缺口。' },
        comparison: { type: 'string', description: '多岗对照反馈。' },
        source_date: { type: 'string', description: '原文采集日期 YYYY-MM-DD。' },
        verification_failed: { type: 'boolean', description: '复查失败时设为 true，保留旧原文与上次核验日，不标记关闭。' },
        failure_note: { type: 'string', description: '复查失败原因说明。' },
        receipt_note: { type: 'string', description: '回执或反馈备注。' },
        allow_duplicate: { type: 'boolean', description: '仅在用户明确确认是两个独立岗位时设为 true。' },
      },
      required: ['company', 'role'],
    },
    dshParameters: {
      job_key: { type: 'string', description: '可选，已知稳定键。' },
      company: { type: 'string', required: true, description: '企业名称。' },
      batch: { type: 'string', description: '招聘批次，如 2027秋招、2027春招、日常实习。' },
      department: { type: 'string', description: '部门或团队。' },
      role: { type: 'string', required: true, description: '岗位名称。' },
      location: { type: 'string', description: '工作地点。' },
      source_url: { type: 'string', description: '公开招聘详情页链接（保留岗位 ID 查询参数和 hash 片段）。' },
      external_job_id: { type: 'string', description: '企业官网职位 ID。' },
      verified_at: { type: 'string', description: '成功核实日期 YYYY-MM-DD（失败复查请勿传）。' },
      availability: { type: 'string', enum: ['unknown', 'open', 'closed'], description: '岗位开放状态。' },
      assessment: { type: 'string', description: '简短判断，不打固定匹配分。' },
      stage: {
        type: 'string',
        enum: ['exploring', 'preparing', 'applied', 'interview', 'offer', 'rejected', 'withdrawn'],
        description: '求职进度阶段。',
      },
      followed: { type: 'boolean', description: '是否关注。' },
      deadline: { type: 'string', description: '截止日期 YYYY-MM-DD。' },
      follow_up_on: { type: 'string', description: '跟进日期 YYYY-MM-DD。' },
      next_action: { type: 'string', description: '唯一突出下一步建议。' },
      channel: { type: 'string', description: '投递渠道（官网/内推/邮箱等）。' },
      channel_source: { type: 'string', description: '渠道出处。' },
      referral_entry: { type: 'string', description: '团队公开邮箱或内推入口。' },
      applied_at: { type: 'string', description: '投递日期 YYYY-MM-DD。' },
      jd_text: { type: 'string', description: 'JD 原文或关键段落。' },
      rules: { type: 'string', description: '当批校招规则、志愿互斥与硬条件。' },
      deduction: { type: 'string', description: '日常工作推演与证据缺口。' },
      comparison: { type: 'string', description: '多岗对照反馈。' },
      source_date: { type: 'string', description: '原文采集日期 YYYY-MM-DD。' },
      verification_failed: { type: 'boolean', description: '复查失败时设为 true，保留旧原文与上次核验日，不标记关闭。' },
      failure_note: { type: 'string', description: '复查失败原因说明。' },
      receipt_note: { type: 'string', description: '回执或反馈备注。' },
      allow_duplicate: { type: 'boolean', description: '仅在用户明确确认是两个独立岗位时设为 true。' },
    },
    async execute(workspaceRoot, args) {
      return stripUndefinedDeep(await upsertJob(workspaceRoot, args as unknown as UpsertJobInput))
    },
  },
  {
    name: 'career_update_status',
    description:
      '按 job_key 更新岗位的关注、进度、开放状态、跟进日期和下一步。若 stage="applied" 或 mark_applied=true，自动走一次完成的归档流程。',
    inputSchema: {
      type: 'object',
      properties: {
        job_key: { type: 'string', description: '目标岗位稳定键。' },
        followed: { type: 'boolean', description: '关注状态。' },
        stage: {
          type: 'string',
          enum: ['exploring', 'preparing', 'applied', 'interview', 'offer', 'rejected', 'withdrawn'],
          description: '新进度阶段。',
        },
        availability: { type: 'string', enum: ['unknown', 'open', 'closed'], description: '岗位开放状态。' },
        assessment: { type: 'string', description: '简短判断。' },
        deadline: { type: 'string', description: '截止日期 YYYY-MM-DD。' },
        follow_up_on: { type: 'string', description: '跟进日期 YYYY-MM-DD。' },
        next_action: { type: 'string', description: '下一步。' },
        mark_applied: { type: 'boolean', description: '设为 true 时调用归档逻辑。' },
        applied_at: { type: 'string', description: '可选，已知投递日期。' },
      },
      required: ['job_key'],
    },
    dshParameters: {
      job_key: { type: 'string', required: true, description: '目标岗位稳定键。' },
      followed: { type: 'boolean', description: '关注状态。' },
      stage: {
        type: 'string',
        enum: ['exploring', 'preparing', 'applied', 'interview', 'offer', 'rejected', 'withdrawn'],
        description: '新进度阶段。',
      },
      availability: { type: 'string', enum: ['unknown', 'open', 'closed'], description: '岗位开放状态。' },
      assessment: { type: 'string', description: '简短判断。' },
      deadline: { type: 'string', description: '截止日期 YYYY-MM-DD。' },
      follow_up_on: { type: 'string', description: '跟进日期 YYYY-MM-DD。' },
      next_action: { type: 'string', description: '下一步。' },
      mark_applied: { type: 'boolean', description: '设为 true 时调用归档逻辑。' },
      applied_at: { type: 'string', description: '可选，已知投递日期。' },
    },
    async execute(workspaceRoot, args) {
      const a = args as {
        job_key: string
        followed?: boolean
        stage?: JobStage
        availability?: JobAvailability
        assessment?: string
        deadline?: string
        follow_up_on?: string
        next_action?: string
        mark_applied?: boolean
        applied_at?: string
      }
      if (a.mark_applied || a.stage === 'applied') {
        const app = await recordApplication(workspaceRoot, {
          job_key: a.job_key,
          applied_at: a.applied_at,
        })
        const statusRes = await updateJobStatus(workspaceRoot, {
          job_key: a.job_key,
          followed: a.followed,
          availability: a.availability,
          assessment: a.assessment,
          deadline: a.deadline,
          follow_up_on: a.follow_up_on,
          next_action: a.next_action,
        })
        return stripUndefinedDeep({ application: app, status: statusRes })
      }
      return stripUndefinedDeep(
        await updateJobStatus(workspaceRoot, {
          job_key: a.job_key,
          followed: a.followed,
          stage: a.stage,
          availability: a.availability,
          assessment: a.assessment,
          deadline: a.deadline,
          follow_up_on: a.follow_up_on,
          next_action: a.next_action,
        }),
      )
    },
  },
  {
    name: 'career_validate_resume',
    description:
      '校验 v1.0 简历 YAML，按原始字节计算 resume_sha256 并用共享原始索引定位 JSON Pointer，核对经历源文件非空摘录后原子写入同名 .evidence.json。未覆盖的可见简介与经历要点列入 evidence.needs_review。verified 只表示原句与来源摘录匹配，陈述含义仍需审核。',
    inputSchema: {
      type: 'object',
      properties: {
        job_key: { type: 'string', description: '岗位键。' },
        resume_path: { type: 'string', description: '可选，相对工作区的简历路径，默认 career/resumes/<job_key>.resume.yml。' },
        claims: {
          type: 'array',
          description: '需要核验出处的陈述列表（仅传 text、可选 itemName/sectionId 与 sources[{id, quote}]）。',
          items: { type: 'object' },
        },
        excluded: {
          type: 'array',
          description: '因缺少证据而被拦截未采纳的陈述列表（{text, reason}）。',
          items: { type: 'object' },
        },
      },
      required: ['job_key'],
    },
    dshParameters: {
      job_key: { type: 'string', required: true, description: '岗位键。' },
      resume_path: { type: 'string', description: '可选，相对工作区的简历路径，默认 career/resumes/<job_key>.resume.yml。' },
      claims: {
        type: 'array',
        description: '需要核验出处的陈述列表（仅传 text、可选 itemName/sectionId 与 sources[{id, quote}]）。',
      },
      excluded: {
        type: 'array',
        description: '因缺少证据而被拦截未采纳的陈述列表（{text, reason}）。',
      },
    },
    async execute(workspaceRoot, args) {
      const a = args as {
        job_key: string
        resume_path?: string
        claims?: EvidenceClaimInput[]
        excluded?: ExcludedClaimInput[]
      }
      return stripUndefinedDeep(await validateResumeAndWriteEvidence(workspaceRoot, a))
    },
  },
  {
    name: 'career_record_application',
    description:
      '一次完成投递归档：首次归档冻结 jd.md / resume.yml / evidence.json / 可选 PDF；同次申请支持补传 PDF 或幂等追加反馈；显式 reapply=true 时新建申请 ID（带已有 application_id 重试保持幂等）。',
    inputSchema: {
      type: 'object',
      properties: {
        job_key: { type: 'string', description: '目标岗位稳定键。' },
        application_id: { type: 'string', description: '可选，重试或补件时传入原申请 ID。' },
        applied_at: { type: 'string', description: '可选，已知投递日期。' },
        resume_path: { type: 'string', description: '可选，指定对应的简历路径。' },
        pdf_path: { type: 'string', description: '可选，实际提交 PDF 路径（工作区内）。' },
        is_submitted_artifact: { type: 'boolean', description: '仅用户明确指认该文件为实际提交件时设为 true。' },
        note: { type: 'string', description: '可选备注或回执（幂等追加）。' },
        reapply: { type: 'boolean', description: '仅在用户明确表示再次投递该岗时设为 true。' },
      },
      required: ['job_key'],
    },
    dshParameters: {
      job_key: { type: 'string', required: true, description: '目标岗位稳定键。' },
      application_id: { type: 'string', description: '可选，重试或补件时传入原申请 ID。' },
      applied_at: { type: 'string', description: '可选，已知投递日期。' },
      resume_path: { type: 'string', description: '可选，指定对应的简历路径。' },
      pdf_path: { type: 'string', description: '可选，实际提交 PDF 路径（工作区内）。' },
      is_submitted_artifact: { type: 'boolean', description: '仅用户明确指认该文件为实际提交件时设为 true。' },
      note: { type: 'string', description: '可选备注或回执（幂等追加）。' },
      reapply: { type: 'boolean', description: '仅在用户明确表示再次投递该岗时设为 true。' },
    },
    async execute(workspaceRoot, args) {
      return stripUndefinedDeep(
        await recordApplication(workspaceRoot, args as unknown as Parameters<typeof recordApplication>[1]),
      )
    },
  },
]
