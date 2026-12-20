import { CORE_TOOL_SPECS } from '../../core/tool-specs.ts'
import type { HostContext, ToolDefinition } from '../types.ts'
import { resolveSessionWorkspaceRoot } from './workspace.ts'

export function registerCareerTools(ctx: HostContext): Array<() => void> {
  return CORE_TOOL_SPECS.map((spec) => {
    const def: ToolDefinition<Record<string, unknown>, unknown> = {
      name: spec.name,
      description: spec.description,
      parameters: spec.dshParameters,
      output: {
        schema: { type: 'object' },
        render: (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }],
      },
      async execute(args, exec) {
        const workspaceRoot = resolveSessionWorkspaceRoot(exec)
        return spec.execute(workspaceRoot, args)
      },
    }
    return ctx.tools.register(def)
  })
}
