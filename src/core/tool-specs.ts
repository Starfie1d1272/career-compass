import { resolveCareerWorkspace, stripUndefinedDeep } from './io.ts'
import { upsertJob, updateJobStatus, STAGE_RANK, type UpdateJobStatusInput } from './jobs.ts'
import { recordApplication } from './applications.ts'
import { validateResumeAndWriteEvidence } from './evidence.ts'
import { authors, kinds, reviseKnowledge, statuses, tasks, type KnowledgeInput } from './knowledge.ts'
import { careerContext } from './context.ts'
import { inspectWorkspace } from './workspace.ts'
import { checkResult, impacts, reviewImpact } from './impact.ts'
import { materialCommand } from './materials.ts'
import { migrate } from './migrate.ts'

type Field = {
  type: string; description?: string; enum?: readonly string[]; items?: Field
  required?: readonly string[]; properties?: Record<string, Field>; additionalProperties?: boolean
}

export interface CoreToolSpec {
  name: string
  description: string
  inputSchema: Field
  dshParameters: Record<string, unknown>
  execute: (root: string, args: Record<string, unknown>) => Promise<unknown>
}

const text = (description?: string): Field => ({ type: 'string', ...(description && { description }) })
const flag = (description: string): Field => ({ type: 'boolean', description })
const choice = (values: readonly string[]): Field => ({ type: 'string', enum: values })
const array = (items: Field): Field => ({ type: 'array', items })
const object = (properties: Record<string, Field>, required: string[] = []): Field =>
  ({ type: 'object', properties, required, additionalProperties: false })
const strings = array(text())
const pin = object({ id: text(), revision: { type: 'integer' } }, ['id', 'revision'])
const sources = array(object({ id: text('经历 ID'), quote: text('原文摘录') }, ['id', 'quote']))
const scope = { task: choice(tasks), job: text('岗位键'), employment: choice(['internship', 'full_time']) }
const status = {
  job_key: text('岗位键'), followed: flag('关注'), stage: choice(Object.keys(STAGE_RANK)),
  availability: choice(['unknown', 'open', 'closed']), assessment: text('匹配判断'), deadline: text('截止日期'),
  follow_up_on: text('跟进日期'), next_action: text('下一步'), applied_at: text('实际投递日期'),
}
const knowledge = object({
  id: text('稳定标识'), kind: choice(kinds), status: choice(statuses), author: choice(authors),
  expected_revision: { type: 'integer', description: '新增传 0，修订传原版本' }, text: text(),
  valid_from: text('YYYY-MM-DD'), valid_until: text('YYYY-MM-DD'), scope: object(scope),
  slot: text('同一取值位置，例如 search.cities'), cities: strings, reason: text('审核理由'),
  limits: strings, tags: strings, origin: text('来源说明或路径'), sources, supports: array(pin),
}, ['id', 'kind', 'status', 'author', 'expected_revision', 'text'])

// CLI and direct host calls do not necessarily pass through a schema validator.
function validate(field: Field, value: unknown, path: string) {
  if (field.type === 'array' && Array.isArray(value)) {
    if (field.items) value.forEach((item, i) => validate(field.items!, item, `${path}[${i}]`))
    return
  }
  if (field.type === 'object' && value && typeof value === 'object' && !Array.isArray(value)) {
    for (const name of field.required ?? []) {
      if (!Object.hasOwn(value, name)) throw new Error(`缺少参数 ${path}.${name}`)
    }
    if (field.properties) {
      for (const [key, item] of Object.entries(value)) {
        if (!Object.hasOwn(field.properties, key)) throw new Error(`未知参数 ${path}.${key}`)
        validate(field.properties[key], item, `${path}.${key}`)
      }
    }
    return
  }
  if (field.type === 'integer' ? Number.isInteger(value) :
    typeof value === field.type && value !== null && !Array.isArray(value) && (!field.enum || field.enum.includes(String(value)))) return
  throw new Error(`参数无效 ${path}`)
}

function tool<T>(name: string, description: string, schema: Field,
  run: (root: string, input: T) => Promise<unknown>): CoreToolSpec {
  const dshParameters = Object.fromEntries(Object.entries(schema.properties!).map(([key, field]) =>
    [key, { ...field, ...(schema.required?.includes(key) && { required: true }) }]))
  return {
    name, description, inputSchema: schema, dshParameters,
    async execute(root, args) {
      validate(schema, args, name)
      const workspace = await resolveCareerWorkspace(root, name === 'career_upsert_job' || name === 'career_revise')
      return stripUndefinedDeep(await run(workspace, args as T))
    },
  }
}

export const CORE_TOOL_SPECS: readonly CoreToolSpec[] = [
  tool('career_upsert_job', '保存岗位当前值和调查记录。JD 原文须明确标记 original。复查失败时保留已核实资料。', object({
    ...status, company: text(), role: text(), batch: text(), location: text('地点原文'), cities: strings, employment: scope.employment,
    excluded_cities: strings, department: text(), source_url: text(), external_job_id: text(),
    verified_at: text('最近成功核验日期'), channel: text(), channel_source: text(), referral_entry: text(),
    jd_text: text(), jd_kind: choice(['original', 'summary', 'unknown']), rules: text(),
    deduction: text('工作推演'), comparison: text(), source_date: text(),
    verification_failed: flag('未能核实'), failure_note: text(), receipt_note: text(),
    allow_duplicate: flag('明确为不同岗位'),
  }, ['company', 'role']), upsertJob),
  tool<UpdateJobStatusInput & { mark_applied?: boolean }>('career_update_status',
    '更新关注、进度和跟进。本人确认已投时 stage=applied 或 mark_applied=true。', object({
      ...status, mark_applied: flag('本人确认已投'), expected: { type: 'object' },
    }, ['job_key']), async (root, input) => {
      const result = await updateJobStatus(root, input.mark_applied ? { ...input, stage: 'applied' } : input)
      if (result.status !== 'updated' || !result.application) return result
      const { application, ...status } = result
      return { application, status }
    }),
  tool('career_validate_resume', '核对无选材源稿的现役简历、经历摘录及事实版本；有源稿的使用 career_material。', object({
    job_key: text(), resume_path: text(), replace_mappings: flag('完整替换旧映射'),
    claims: array(object({ text: text(), itemName: text(), sectionId: text(), sources, supports: array(pin),
      expression: pin, reason: text() }, ['text', 'sources'])),
    excluded: array(object({ text: text(), reason: text() }, ['text', 'reason'])),
  }, ['job_key']), validateResumeAndWriteEvidence),
  tool('career_record_application', '本人确认已投后冻结快照。附件与网页分别标明证据程度，同一次补件只追加。', object({
    job_key: text(), application_id: text(), applied_at: text(), resume_path: text(),
    is_submitted_artifact: flag('仅指明确提交的 YAML'), pdf_path: text(), pdf_state: choice(['submitted', 'draft', 'unconfirmed']),
    web_form_path: text('已记录的网页文本'), web_form_state: choice(['draft', 'read_back', 'submitted', 'unconfirmed']),
    web_form_coverage: choice(['partial', 'complete', 'unknown']), receipt_path: text(), rules_path: text(),
    channel: text(), cities: strings, note: text(), reapply: flag('本人明确再次投递'),
  }, ['job_key']), recordApplication),
  tool('career_context', '按任务读取当前约束、选材、来源和待核项。面试须指定 application。', object({
    ...scope, application: text(), query: text('经历或参考资料关键词'), date: text('适用日 YYYY-MM-DD'),
  }, ['task']), careerContext),
  tool('career_check', '只读核对岗位、材料、证据、版本、附件摘要和待复核项。', object({}),
    async root => checkResult(await inspectWorkspace(root, { audit: true }))),
  tool('career_migrate', '预演旧资料转换。apply=true 才写入，capture_resumes 可逐稿无损提取选材源稿。', object({
    apply: flag('执行转换'), capture_resumes: flag('转为选材源稿'),
  }), migrate),
  tool<{ records: KnowledgeInput[] }>('career_revise', '按原版本修订事实、表达、约束和判断，列出受影响材料。限定范围另建标识。', object({
    records: array(knowledge),
  }, ['records']), async (root, args) => {
    const records = await reviseKnowledge(root, args.records)
    const data = await inspectWorkspace(root)
    return { records, affected: [...new Set(records.map(r => r.id))].flatMap(id => impacts(data, id)) }
  }),
  tool<{ id: string }>('career_impact', '按稳定标识追踪直接依赖、候选引文和历史快照。', object({ id: text() }, ['id']),
    async (root, { id }) => {
      const data = await inspectWorkspace(root)
      return { revisions: data.records.filter(r => r.id === id), affected: impacts(data, id) }
    }),
  tool('career_review', '记录本次影响复核结论，可附理由；材料或事实变化后重新核对。', object({
    fingerprint: text(), verdict: choice(['accurate', 'rewrite']), reason: text(),
  }, ['fingerprint', 'verdict']), reviewImpact),
  tool('career_material', '从现役简历提取选材源稿，预览或生成简历、网申字段及证据。', object({
    action: choice(['capture', 'preview', 'render']), kind: choice(['resume', 'form']), id: text(), job_key: text(),
  }, ['action', 'kind', 'id']), materialCommand),
]
