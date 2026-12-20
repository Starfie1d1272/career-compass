import type { HostContext } from '../types/dsh.ts'
import { registerCareerCommands } from './commands.ts'
import { registerCareerSkillProvider } from './skill-provider.ts'
import { registerCareerTools } from './tools.ts'

export const name = 'dsh-career'
export const inject = ['tools', 'commands', 'skills'] as const

export function apply(ctx: HostContext): void {
  const disposers = [
    ...registerCareerTools(ctx),
    registerCareerCommands(ctx),
    registerCareerSkillProvider(ctx),
  ]

  if (typeof ctx.effect === 'function') {
    ctx.effect(() => () => {
      for (const dispose of disposers) {
        try {
          dispose()
        } catch {
          // Best-effort teardown
        }
      }
    }, 'dsh-career: host registrations')
  }
}

export * from './io.ts'
export * from './csv.ts'
export * from './jobs.ts'
export * from './evidence.ts'
export * from './applications.ts'
export { executeCareerCommand } from './commands.ts'
export { registerCareerSkillProvider, resolveBundledSkillDir } from './skill-provider.ts'
