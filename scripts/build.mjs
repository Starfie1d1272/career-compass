import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import esbuild from 'esbuild'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const libDir = resolve(root, 'lib')

const CLIENT_EXTERNALS = [
  'react',
  'react/jsx-runtime',
  'react-dom',
  'react-dom/client',
  '@deepseek-ai/cordis',
  'zod',
  '@tanstack/react-virtual',
  '@deepseek-ai/dsh-client-store',
  '@deepseek-ai/dsh-client-ui-slots',
  '@deepseek-ai/dsh-client-ui-primitives',
  '@deepseek-ai/dsh-client-ui-dockkit',
]

const HOST_EXTERNALS = [
  'yaml',
  'zod',
  'marked',
  '@deepseek-ai/cordis',
  '@deepseek-ai/dsh-*',
  'node:*',
]

async function build() {
  await rm(libDir, { recursive: true, force: true })
  await mkdir(libDir, { recursive: true })

  // 1. Build Host plugin (Node ESM)
  await esbuild.build({
    entryPoints: [resolve(root, 'src/host/index.ts')],
    outfile: resolve(libDir, 'index.js'),
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node20',
    sourcemap: true,
    external: HOST_EXTERNALS,
    banner: {
      js: '// dsh-career host plugin',
    },
  })

  // 2. Read client stylesheet text to register via DSH __ModuleLoader__ meta.stylesheets
  const cssPath = resolve(root, 'src/client/styles.css')
  let cssText = ''
  try {
    cssText = await readFile(cssPath, 'utf8')
  } catch {
    cssText = ''
  }

  const metaFragment = cssText
    ? `, meta: () => ({ stylesheets: { "src/client/styles.css": { text: () => ${JSON.stringify(cssText)} } } })`
    : ''

  // 3. Build Client plugin (Browser CJS wrapped in DSH __ModuleLoader__.load)
  await esbuild.build({
    entryPoints: [resolve(root, 'src/client/index.ts')],
    outfile: resolve(libDir, 'client.js'),
    bundle: true,
    platform: 'browser',
    format: 'cjs',
    target: 'es2022',
    sourcemap: true,
    jsx: 'automatic',
    external: CLIENT_EXTERNALS,
    define: {
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV ?? 'production'),
    },
    banner: {
      js: `window.__ModuleLoader__.load({ id: "dsh-career", factory: (require) => {\nvar module = { exports: {} }; var exports = module.exports;`,
    },
    footer: {
      js: `return module.exports; }${metaFragment} });`,
    },
  })

  // 4. Emit lightweight declaration stubs for package exports
  const hostTypesDir = resolve(libDir, 'types/host')
  const clientTypesDir = resolve(libDir, 'types/client')
  await mkdir(hostTypesDir, { recursive: true })
  await mkdir(clientTypesDir, { recursive: true })
  await writeFile(
    resolve(hostTypesDir, 'index.d.ts'),
    `export declare const name: string\nexport declare const inject: readonly string[]\nexport declare function apply(ctx: any): void\n`,
    'utf8',
  )
  await writeFile(
    resolve(clientTypesDir, 'index.d.ts'),
    `export declare const inject: readonly string[]\nexport declare function apply(ctx: any): void\n`,
    'utf8',
  )

  console.log('[dsh-career] built lib/index.js and lib/client.js')
}

build().catch((error) => {
  console.error(error)
  process.exit(1)
})
