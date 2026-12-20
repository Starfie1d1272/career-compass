import { chmod, copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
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

const NODE_EXTERNALS = [
  'yaml',
  'zod',
  '@deepseek-ai/cordis',
  '@deepseek-ai/dsh-*',
  'node:*',
]

async function build() {
  await rm(libDir, { recursive: true, force: true })
  await mkdir(libDir, { recursive: true })

  // 1. Build DSH Host plugin (Node ESM)
  await esbuild.build({
    entryPoints: [resolve(root, 'src/dsh/host/index.ts')],
    outfile: resolve(libDir, 'index.js'),
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node20',
    sourcemap: true,
    external: NODE_EXTERNALS,
    banner: {
      js: '// career-compass DSH host plugin',
    },
  })

  // 2. Copy shared stylesheet to lib/client.css and embed in DSH client bundle meta
  const cssPath = resolve(root, 'src/ui/styles.css')
  const cssText = await readFile(cssPath, 'utf8')
  await copyFile(cssPath, resolve(libDir, 'client.css'))

  const metaFragment = `, meta: () => ({ stylesheets: { "src/ui/styles.css": { text: () => ${JSON.stringify(cssText)} } } })`

  // 3. Build DSH Client plugin (Browser CJS wrapped in DSH __ModuleLoader__.load)
  await esbuild.build({
    entryPoints: [resolve(root, 'src/dsh/client/index.ts')],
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
      js: `window.__ModuleLoader__.load({ id: "career-compass", factory: (require) => {\nvar module = { exports: {} }; var exports = module.exports;`,
    },
    footer: {
      js: `return module.exports; }${metaFragment} });`,
    },
  })

  // 4. Build standalone CLI (stdio MCP server + local browser workbench HTTP/SSE server)
  const cliOut = resolve(libDir, 'cli.js')
  await esbuild.build({
    entryPoints: [resolve(root, 'src/cli/index.ts')],
    outfile: cliOut,
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node20',
    sourcemap: true,
    external: NODE_EXTERNALS,
    banner: {
      js: '#!/usr/bin/env node\n// career-compass CLI (mcp | ui)',
    },
  })
  await chmod(cliOut, 0o755)

  // 5. Build self-contained local browser workbench app bundle (zero CDN)
  await esbuild.build({
    entryPoints: [resolve(root, 'src/web/app.tsx')],
    outfile: resolve(libDir, 'web-app.js'),
    bundle: true,
    platform: 'browser',
    format: 'esm',
    target: 'es2022',
    sourcemap: true,
    jsx: 'automatic',
    minify: true,
    define: {
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
  })

  // 6. Emit lightweight declaration stubs for package exports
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

  console.log('[career-compass] built lib/index.js, lib/client.js, lib/client.css, lib/cli.js, lib/web-app.js')
}

build().catch((error) => {
  console.error(error)
  process.exit(1)
})
