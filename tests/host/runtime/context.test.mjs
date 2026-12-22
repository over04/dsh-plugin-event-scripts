import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dirname } from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { host, bindSource } from '../fixtures/workspace.mjs'
import { input, submission, testAgent } from '../fixtures/agent.mjs'

test('三类生成的入口共用工作区 SDK，能在标准 TS 项目中独立通过检查', async t => {
  const { add } = await host(t)
  const { absolutePath } = await add('input.enter', 'enter')
  await add('prompt.beforeSend', 'before')
  await add('prompt.afterSend', 'after')
  const project = dirname(dirname(dirname(absolutePath)))
  const tsc = fileURLToPath(new URL('../../../node_modules/typescript/bin/tsc',import.meta.url))
  execFileSync(process.execPath,[tsc,'--noEmit','--project',project], {cwd:project, stdio:'inherit'})
})

test('ctx 可以读取脚本工作区、记录日志和发送通知，返回值仍能拦截输入', async t => {
  const { id, op, add, notices, warnings, stop } = await host(t)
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
    `if ('process' in globalThis || 'fetch' in globalThis || '__request' in globalThis) throw Error('isolation')`,
    `event.text=model.name; return event`,
  ])
  const out=await h.op('compose',{event:submission({source:'button'})})
  assert.equal(out.text,'b',JSON.stringify(h.warnings))
  assert.deepEqual(h.warnings,[])
})
