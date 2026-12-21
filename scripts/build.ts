import { build } from 'esbuild'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const banner = '// 由 npm run build 从 TypeScript 生成。\n'

await build({
  entryPoints: { index: join(root, 'src/index.ts'), runner: join(root, 'src/host/runner.ts') },
  outdir: join(root, 'lib'),
  bundle: true,
  define: { __HOOK_TYPES__: JSON.stringify(readFileSync(join(root, 'src/shared/hooks.d.ts'), 'utf8')) },
  charset: 'utf8',
  format: 'esm',
  platform: 'node',
  external: ['typescript'], // Loaded only in the compiler Worker, with its standard libraries.
  target: 'es2022',
  banner: { js: banner },
  minifySyntax: true,
})

await build({
  entryPoints: [join(root, 'src/client/index.ts')],
  outfile: join(root, 'lib/client.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2022',
  charset: 'utf8',
  banner: { js: banner },
  loader: { '.css': 'text' },
  minify: true,
  legalComments: 'eof',
})
