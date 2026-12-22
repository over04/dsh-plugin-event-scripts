import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/** The workbench writes a self-contained declaration; source domains stay independently typed. */
export function declarations(root:string) {
  const shared = join(root, 'src/shared')
  const entry = readFileSync(join(shared, 'hooks.d.ts'), 'utf8')
  const files = [...entry.matchAll(/^export \* from '\.\/contract\/(\w+)\.js'$/gm)]
  if (!files.length) throw Error('Missing script declarations')
  return files.map(([,name]) => {
    const body = readFileSync(join(shared, 'contract', name+'.d.ts'), 'utf8')
    return body.replace(/^import type \{[^{}]+\} from '\.\/\w+\.js'\r?\n/gm, '').trim()
  }).join('\n\n')+'\n'
}
