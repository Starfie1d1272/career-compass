import type { HostContext } from '../types.ts'
import { registerCareerCommands } from './commands.ts'
import { registerCareerSkillProvider } from './skill-provider.ts'
import { registerCareerTools } from './tools.ts'

export const name = 'career-compass'
export const inject = ['tools', 'commands', 'skills'] as const

export function apply(ctx: HostContext): void {
  const disposers = [
    ...registerCareerTools(ctx),
    registerCareerCommands(ctx),
    registerCareerSkillProvider(ctx),
  ]

  if (typeof ctx.effect === 'function') {
    ctx.effect(
      () => () => {
        for (const dispose of disposers) {
          try {
            dispose()
          } catch {
            // Best-effort teardown
          }
        }
      },
      'career-compass: host registrations',
    )
  }
}

export * from '../../core/index.ts'
export { resolveSessionWorkspaceRoot } from './workspace.ts'
export { registerCareerSkillProvider, resolveBundledSkillDir } from './skill-provider.ts'
