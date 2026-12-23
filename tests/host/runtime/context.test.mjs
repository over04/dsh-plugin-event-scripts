import { test } from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { mkdir, symlink } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { host, bindSource } from '../fixtures/workspace.mjs'
import { input, submission, testAgent } from '../fixtures/agent.mjs'

test('工作区 SDK 可编译并模拟真实入口', async t => {
  const { add, op } = await host(t)
  const [{root}] = await op('list')
  await add(input.type, 'enter')
  const installed = fileURLToPath(new URL('../../../node_modules/', import.meta.url))
  const modules = join(root, 'node_modules')
  await mkdir(modules)
  await symlink(join(installed, '@types'), join(modules, '@types'), 'junction')
  await symlink(join(root, 'sdk'), join(modules, 'dsh-event-scripts'), 'junction')
  execFileSync(process.execPath, [join(installed, 'typescript/bin/tsc'), '--skipLibCheck', 'false'], {cwd: root, stdio:'inherit'})
  const {simulate} = await import(pathToFileURL(join(root, 'sdk/index.js')))
  const {default: handler} = await import(pathToFileURL(join(root, 'dist/src/hooks/enter.js')))
  assert.deepEqual((await simulate(handler, input)).value, input)
})

test('ctx 可以读取脚本工作区、记录日志和发送通知，返回值仍能拦截输入', async t => {
  const { id, op, add, notices, warnings, stop, enable } = await host(t)
  const entry = await add('input.enter','notice')
  assert.match(entry.text, /async \(event, ctx\)/)
  await op('save', {path:entry.path, revision:entry.revision, text:`
    export default async (event, ctx) => {
      const run=ctx.get_run()
      const {root,id}=run.hook.workspace
      const project=JSON.parse(await (await root.get_file('package.json')).read_text())
      if (!root.path.endsWith(id) || !(await root.list()).some(f => f.path === run.hook.entry)) throw Error('workspace')
      run.log.warn(project.name)
      ctx.get_client().notify(run.hook.name + ':' + event.text,{level:'warning',hold_ms:1250})
      return null
    }` })
  await enable()
  const reader = (await notices()).body.getReader()
  await reader.read() // initial SSE comment
  assert.equal(await op('compose',{event:submission()}),null)
  assert.match(warnings[0],new RegExp('演示项目 / notice: events-' + id))
  stop()
  const frame = new TextDecoder().decode((await reader.read()).value)
  assert.deepEqual(JSON.parse(frame.slice('data: '.length)),{level:'warning',text:'notice:你好',holdMs:1250,sessionId:input.sessionId})
  assert.ok((await reader.read()).done)
})


test('根入口只有方法，服务方同名模型及本地模块隔离',async t=>{
  const h=await host(t)
  testAgent(h)
  h.services.llm={listProviders:()=>[{id:'a',name:'A'},{id:'b',name:'B'}],
    listModels:async provider=>[{provider,id:'common',name:provider,apiKey:'private',inputModalities:['text']}]}
  await bindSource(h,'input.beforeSubmit','inspect',[
    `if(Object.values(ctx).some(v=>typeof v!=='function')) throw Error('root')`,
    `const config=ctx.get_settings(), session=ctx.get_session(), run=ctx.get_run()`,
    `if ('global' in ctx||'current' in ctx||'models' in config||config!==ctx.get_settings()||run.submission.session!==session) throw Error('ownership')`,
    `const models=config.get_models(), model=config.get_model(session.selected_model!)`,
    `if (models.length!==2||models[1]!==model||config.providers[1].models[0]!==model||!Object.isFrozen(models)||!model||'apiKey' in model) throw Error('catalog')`,
    `if (process.permission.has('fs.read') || process.permission.has('child') || process.env.DSH_HOME) throw Error('isolation')`,
    `event.text=model.name; return event`,
  ])
  await h.enable()
  const out=await h.op('compose',{event:submission({source:'button'})})
  assert.equal(out.text,'b',JSON.stringify(h.warnings))
  assert.deepEqual(h.warnings,[])
})
