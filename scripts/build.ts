import { build } from 'esbuild'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { declarations } from './build/declarations.ts'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const banner = '// 由 npm run build 从 TypeScript 生成。\n'

const testing = await build({
  entryPoints:[join(root,'src/sandbox/testing.ts')], bundle:true, write:false,
  platform:'node', format:'esm', target:'es2022', charset:'utf8',
})

await build({
  entryPoints: { index: join(root, 'src/index.ts'), runner: join(root, 'src/host/isolation/runner.ts'),
    compiler: join(root,'src/host/isolation/compiler.ts') },
  outdir: join(root, 'lib'),
  bundle: true,
  define: { __TEST_SDK__: JSON.stringify(testing.outputFiles[0].text), __HOOK_TYPES__: JSON.stringify(declarations(root)) },
  charset: 'utf8',
  format: 'esm',
  platform: 'node',
  external: ['typescript','esbuild'],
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
