import { executeCareerCommand } from '../../core/commands.ts'
import type { HostContext } from '../types.ts'
import { resolveSessionWorkspaceRoot } from './workspace.ts'

export function registerCareerCommands(ctx: HostContext): () => void {
  return ctx.commands.register({
    name: 'career',
    description:
      'Direct career board mutations (no model turn): toggle-follow, mark-applied, update-status, import-csv',
    input: { hint: '<toggle-follow|mark-applied|update-status|import-csv> <args>' },
    handler: ({ agent, rawInput }) => {
      const workspaceRoot = resolveSessionWorkspaceRoot({ agent })
      return executeCareerCommand(workspaceRoot, rawInput)
    },
  })
}
