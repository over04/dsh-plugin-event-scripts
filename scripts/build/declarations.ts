import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { events, eventNames } from '../../src/shared/events.ts'

/** The workbench writes a self-contained declaration; source domains stay independently typed. */
export function declarations(root:string) {
  const shared = join(root, 'src/shared')
  const entry = readFileSync(join(shared, 'hooks.d.ts'), 'utf8')
  const files = [...entry.matchAll(/^export \* from '\.\/contract\/(\w+)\.js'$/gm)]
  if (!files.length) throw Error('Missing script declarations')
  const header=entry.split('\n')[0]
  return header+'\n'+files.map(([,name]) => {
    let body = readFileSync(join(shared, 'contract', name+'.d.ts'), 'utf8')
    if (name === 'events') {
      // Publish the literal policy, never a path back into the plugin source tree.
      const catalog = eventNames.map(key => {
        const {scope,depth,action,message} = events[key]
        return `  '${key}': {scope:'${scope}'; depth:'${depth}'; action:'${action}'; message:${message}}`
      })
      body = body.replace("typeof import('../events.js').events", ['{',...catalog,'}'].join('\n'))
    }
    return body.replace(/^import type \{[^{}]+\} from '\.\/\w+\.js'\r?\n/gm, '').trim()
  }).join('\n\n')+'\n'
}
