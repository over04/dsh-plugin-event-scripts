import { test } from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { copyFile, cp, readFile, readdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { host, bindSource, name } from '../fixtures/workspace.mjs'
import { input, submission, testAgent } from '../fixtures/agent.mjs'

test('共享 SDK：换设备后两个工作区可直接解析、编译和模拟入口', async t => {
  const { add, op, home, stop, mount, enable } = await host(t)
  await add(input.type, 'enter')
  await op('create', {name:'第二个工作区'})
  stop()
  const from = join(home, 'data', name)
  process.env.DSH_HOME = join(home, '另一台设备')
  const to = join(process.env.DSH_HOME, 'data', name)
  await cp(join(from, 'workspaces'), join(to, 'workspaces'), {recursive:true})
  await copyFile(join(from, 'projects.json'), join(to, 'projects.json'))
  mount()
  const [{root, hooks}, other] = await op('list')
  const shared = join(to, 'node_modules/dsh-event-scripts/index.js')
  for (const dir of [root, other.root]) {
    assert.deepEqual(await readdir(join(dir, 'sdk')), ['bindings.d.ts'])
    const manifest = join(dir, 'package.json')
    assert.equal(JSON.parse(await readFile(manifest, 'utf8')).dependencies?.['dsh-event-scripts'], undefined)
    assert.equal(createRequire(manifest).resolve('dsh-event-scripts'), shared)
  }
  assert.match((await op('read', {path:'sdk/bindings.d.ts'})).text, /enter[.]ts/)
  assert.doesNotMatch((await op('read', {id:other.id, path:'sdk/bindings.d.ts'})).text, /enter[.]ts/)

  // TypeScript and Node must resolve both public entry points without npm install or SDK links.
  await writeFile(join(root, 'src/utils/mock.ts'), "export { simulate } from 'dsh-event-scripts/testing'")
  const tsc = fileURLToPath(new URL('../../../node_modules/typescript/bin/tsc', import.meta.url))
  execFileSync(process.execPath, [tsc, '--skipLibCheck', 'false'], {cwd:root, stdio:'inherit'})
  const {simulate} = await import(pathToFileURL(join(root, 'dist/src/utils/mock.js')))
  const {default: handler} = await import(pathToFileURL(join(root, 'dist/src/hooks/enter.js')))
  assert.deepEqual((await simulate(handler, input)).value, input)
  await enable()
  await op('edit', {hookId:hooks[0].id, name:'enter', event:'prompt.afterSend'})
  const {catalog:[invalid]} = await op('workspace', {enabled:true})
  assert.equal(invalid.enabled, false)
  assert.match(invalid.hooks[0].error, /Hook 参数不匹配/)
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
