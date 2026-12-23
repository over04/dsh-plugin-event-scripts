import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { directory } from './files.js'
import type { Hook } from '../../shared/protocol.js'

declare const __HOOK_TYPES__:string
declare const __TEST_SDK__:string
const json=(value:unknown)=>JSON.stringify(value,null,2)+'\n'

// The IDE and tsc see the same binding signatures without access to the private registry.
export function contracts(hooks:readonly Hook[]) {
  return [
    '// 工作台根据入口绑定生成。请在工作台修改绑定。',
    "import type { Handler } from './index.js'",
    'type Check<T, Actual extends T> = Actual',
    ...hooks.map(({entry,event},i)=>`export type Hook${i} = Check<Handler<'${event}'>, typeof import(${JSON.stringify('../'+entry)}).default>`),
    '',
  ].join('\n')
}

export async function initialize(root:string,id:string) {
  for (const path of ['src/hooks','src/utils','sdk']) await directory(join(root,path),true)
  const files={
    'package.json':json({name:`events-${id}`,private:true,type:'module',engines:{node:'>=24'},
      scripts:{check:'tsc --noEmit --skipLibCheck false',build:'tsc',test:'npm run build && node --test'},
      dependencies:{'dsh-event-scripts':'file:./sdk'},devDependencies:{'@types/node':'24.10.1',typescript:'5.9.3'}}),
    'tsconfig.json':json({compilerOptions:{strict:true,skipLibCheck:true,types:['node'],lib:['ES2022'],target:'ES2022',
      module:'NodeNext',rootDir:'.',outDir:'dist',rewriteRelativeImportExtensions:true,noEmitOnError:true,
      noUncheckedSideEffectImports:true,verbatimModuleSyntax:true},include:['src','sdk/*.d.ts']}),
    'sdk/package.json':json({name:'dsh-event-scripts',version:'1.0.0',private:true,type:'module',exports:{
      '.':{types:'./index.d.ts',default:'./index.js'},'./testing':{types:'./testing.d.ts',default:'./index.js'},
    }}),
    'sdk/index.d.ts':__HOOK_TYPES__,
    'sdk/bindings.d.ts':contracts([]),
    'sdk/index.js':__TEST_SDK__,
    'sdk/testing.d.ts': [
      "import type { EventName, EventOf, Handler } from './index.js'",
      'export function simulate<K extends EventName>(handler:Handler<K>,event:EventOf<K>):',
      '  Promise<{ value:Awaited<ReturnType<Handler<K>>>; plan:unknown; effects:unknown[] }>', '',
    ].join('\n'),
    '.npmrc':'cache=.npm-cache\n',
    '.gitignore':'node_modules/\ndist/\n.npm-cache/\n',
  }
  for (const [path,body] of Object.entries(files)) await writeFile(join(root,path),body,{flag:'wx',mode:0o600})
}
