import { parse } from 'yaml'
import { normalizeCity } from './dossier.ts'
import { listEntries, readOptional, workspaceFile } from './io.ts'
import { day, type Knowledge } from './knowledge.ts'

export const profilePath = 'career/profile.yml'
export const preferencesPath = 'career/preferences.md'
export const referenceDirs = ['career/reference', 'career/references', 'career/campus-knowledge']
export const legacyCitiesId = 'legacy.search.cities'

export async function referenceFiles(root: string, dir: string): Promise<string[]> {
  const entries = await listEntries(await workspaceFile(root, dir))
  const paths = await Promise.all(entries.filter(e => !e.name.startsWith('.')).map(e => {
    const path = `${dir}/${e.name}`
    return e.isDirectory() ? referenceFiles(root, path) : e.isFile() ? [path] : []
  }))
  return paths.flat()
}

// The old structured list was a preference, not an allowlist. Only lift an
// exact city list explicitly stated as exclusive by the person, in confirmed notes.
export function legacyCityConstraint(rawProfile: string, preferences: string): Knowledge | undefined {
  const profile = parse(rawProfile)
  if (!Array.isArray(profile?.location_preferences)) return
  const cities: string[] = profile.location_preferences.filter((city: unknown): city is string =>
    typeof city === 'string' && !!city.trim())
  const sections = preferences.split(/^##\s+/m).slice(1)
  const declarations = sections.filter(section => /^已确认[ \t]*\r?\n/.test(section))
    .flatMap(section => section.split(/\r?\n/).filter(line => /^[-*]\s+/.test(line))
      .flatMap(line => line.slice(2).split(/[。；]/)))
    .map(text => text.trim())
    .flatMap(text => {
      const match = text.match(/^(?:现阶段|当前|目前)?(?:正式工作和实习的)?(?:岗位发现、筛选及投递建议|求职城市|投递城市|目标城市)\s*[:：]?\s*(?:仅考虑|只考虑|仅限于?|只限于?)\s*(.+?)\s*[（(](\d{4}-\d\d-\d\d)\s*本人(?:再次)?(?:明确|确认)[）)]$/)
      if (!match) return []
      const selected = match[1].split(/[、，,／/]|(?:或|和)/).map(name =>
        cities.find(city => normalizeCity(city) === normalizeCity(name.trim())))
      if (!selected.length || selected.some(city => city === undefined)) return []
      try { day(match[2]) } catch { return [] }
      return [{ text, date: match[2], cities: [...new Set(selected as string[])] }]
    })
  if (!declarations.length) return
  // A contradictory old note needs a human choice; don't guess which one applies.
  const [confirmed, ...other] = declarations.sort((a, b) => b.date.localeCompare(a.date))
  if (other.some(d => d.date === confirmed.date && [...d.cities].sort().join('|') !== [...confirmed.cities].sort().join('|'))) return
  return {
    id: legacyCitiesId, revision: 1, kind: 'constraint', author: 'user', status: 'confirmed',
    slot: 'search.cities', cities: confirmed.cities, text: confirmed.text,
    origin: `${preferencesPath}#已确认`, valid_from: confirmed.date, recorded_at: `${confirmed.date}T00:00:00.000Z`,
  }
}

export async function readOriginals(root: string) {
  const paths = await Promise.all([profilePath, preferencesPath].map(path => workspaceFile(root, path)))
  return Promise.all(paths.map(readOptional))
}
