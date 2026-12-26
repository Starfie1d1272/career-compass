import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

function readPackageVersion(): string {
  try {
    const here = dirname(fileURLToPath(import.meta.url))
    const pkgPath = here.endsWith('/lib') || here.endsWith('\\lib')
      ? resolve(here, '..', 'package.json')
      : resolve(here, '..', '..', 'package.json')
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as { version?: string }
    if (pkg.version) return pkg.version
  } catch {
    // ignore
  }
  return '0.0.0'
}

export const VERSION = readPackageVersion()
