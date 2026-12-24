import { lstat, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { directory, replace } from './files.js'
import { json, sdkName } from './template.js'

declare const __HOOK_TYPES__:string
declare const __TEST_SDK__:string

const sdkFiles = {
  'package.json':json({name:sdkName,version:'1.0.0',private:true,type:'module',exports:{
    '.':{types:'./index.d.ts',default:'./index.js'},'./testing':{types:'./testing.d.ts',default:'./index.js'},
  }}),
  'index.d.ts':__HOOK_TYPES__,
  'index.js':__TEST_SDK__,
  'testing.d.ts': [
    "import type { EventName, EventOf, Handler } from './index.js'",
    '/** 显式传入同一个 variables Map 可模拟跨调用持久变量；默认每次独立。 */',
    'export function simulate<K extends EventName>(handler:Handler<K>,event:EventOf<K>,',
    '  options?:{variables?:Map<string,unknown>; workspaceId?:string}):',
    '  Promise<{ value:Awaited<ReturnType<Handler<K>>>; plan:unknown; effects:unknown[] }>', '',
  ].join('\n'),
}

async function matchesFile(path:string, expected:string) {
  try {
    const stat=await lstat(path)
    return stat.isFile() && stat.nlink===1 && stat.size===Buffer.byteLength(expected) &&
      await readFile(path,'utf8')===expected
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return false
    throw error
  }
}

/** Node and TypeScript both search the ancestors of workspaces/<id>. */
export async function ensureSdk(root:string) {
  const modules=await directory(join(root,'node_modules'),true)
  const sdk=await directory(join(modules,sdkName),true)
  for (const [file,body] of Object.entries(sdkFiles)) {
    const path=join(sdk,file)
    if (!await matchesFile(path,body)) await replace(path,body)
  }
}
