import { readFile } from 'node:fs/promises'
import { dirname, join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseDocument } from 'yaml'
import type { HostContext, SkillCandidate, SkillDefinition } from '../types/dsh.ts'

const PROVIDER_NAME = 'dsh-career'
const SKILL_NAME = 'career'
const BUNDLED_RANK = 100

interface ParsedSkillFile {
  readonly description: string
  readonly content: string
}

function parseSkillMarkdown(raw: string): ParsedSkillFile {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) {
    return { description: 'Career exploration, campus recruitment tracking, evidence-linked resume tailoring, and interview preparation.', content: raw.trim() }
  }
  const frontmatter = parseDocument(match[1]).toJSON() as { description?: unknown } | null
  const description =
    frontmatter && typeof frontmatter.description === 'string' && frontmatter.description.trim()
      ? frontmatter.description.trim()
      : 'Career exploration, campus recruitment tracking, evidence-linked resume tailoring, and interview preparation.'
  return { description, content: match[2].trim() }
}

export function resolveBundledSkillDir(): string {
  // From lib/index.js -> ../skills/career ; from src/host/skill-provider.ts -> ../../skills/career
  if (typeof import.meta.url === 'string' && import.meta.url.startsWith('file:')) {
    const here = dirname(fileURLToPath(import.meta.url))
    if (here.includes(`${sep}src${sep}host`)) {
      return join(here, '..', '..', 'skills', SKILL_NAME)
    }
    return join(here, '..', 'skills', SKILL_NAME)
  }
  return join(process.cwd(), 'skills', SKILL_NAME)
}

export function registerCareerSkillProvider(
  ctx: HostContext,
  skillDir: string = resolveBundledSkillDir(),
): () => void {
  const skillFilePath = join(skillDir, 'SKILL.md')
  const resourceBasePath = skillDir.split(sep).join('/')

  return ctx.skills.registerProvider((control) => ({
    name: PROVIDER_NAME,
    async list(options) {
      try {
        const raw = await readFile(skillFilePath, { encoding: 'utf8', signal: options.signal })
        const parsed = parseSkillMarkdown(raw)
        const candidate: SkillCandidate = {
          name: SKILL_NAME,
          description: parsed.description,
          invocation: { modelInvocable: true, userInvocable: true },
          provider: PROVIDER_NAME,
          source: 'bundled',
          rank: BUNDLED_RANK,
          resourceBase: { kind: 'directory', path: resourceBasePath },
          locator: skillFilePath,
        }
        return { candidates: [candidate], complete: true }
      } catch (error) {
        if (options.signal?.aborted) throw error
        ctx.logger?.warn?.(`[dsh-career] failed to list bundled skill: ${String(error)}`)
        return { candidates: [], complete: false }
      }
    },
    async get(candidate, options): Promise<SkillDefinition | undefined> {
      try {
        const raw = await readFile(candidate.locator, { encoding: 'utf8', signal: options.signal })
        const parsed = parseSkillMarkdown(raw)
        return {
          name: candidate.name,
          description: parsed.description,
          invocation: candidate.invocation,
          provider: candidate.provider,
          source: candidate.source,
          resourceBase: candidate.resourceBase,
          content: parsed.content,
        }
      } catch (error) {
        if (options.signal?.aborted) throw error
        control.invalidate()
        return undefined
      }
    },
  }))
}
