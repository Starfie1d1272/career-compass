import { resolve } from 'node:path'
import type { AgentLike, ToolRunContext } from '../types.ts'

/**
 * Resolve the current DSH session's workspace root directory.
 * Auto-save paths always stay bound to this session workspace.
 */
export function resolveSessionWorkspaceRoot(
  ctx?: ToolRunContext | { readonly agent?: AgentLike },
): string {
  const fromHost = ctx && 'host' in ctx ? ctx.host?.cwd : undefined
  const fromAgent = ctx?.agent?.cwd ?? ctx?.agent?.session?.meta?.cwd ?? ctx?.agent?.session?.cwd
  return resolve(fromHost || fromAgent || process.cwd())
}
