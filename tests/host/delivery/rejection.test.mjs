import { test } from 'node:test'
import assert from 'node:assert/strict'
import { host, bindSource } from '../fixtures/workspace.mjs'
import { testAgent, submission } from '../fixtures/agent.mjs'

test('模型拒收替换图片：停止原输入链，保留草稿，显示拒收原因',async t=>{
  const h=await host(t)
  const {sent}=testAgent(h)
  h.services.llm={listProviders:()=>[{id:'b'}],listModels:async()=>[{provider:'b',id:'common',inputModalities:['text']}]}
  await bindSource(h,'input.enter','image',[
    `const {media,submission}=ctx.get_run()`,
    `submission.send(await media.base64('shot.png','image/png','YWJj').as_image())`,
    `return null`,
  ])
  await h.add('input.beforeSubmit','unexpected',`throw Error('后续入口不应执行')`)
  await h.enable()
  const reader=(await h.notices()).body.getReader()
  t.after(()=>reader.cancel())
  await reader.read()
  const event=submission({text:'不要把原稿发送给模型'})
  assert.equal(await h.op('compose',{event}),null)
  assert.deepEqual(sent,[])
  assert.equal(h.warnings.length,1)
  assert.match(h.warnings[0],/MODEL_NO_IMAGE/)
  const data=new TextDecoder().decode((await reader.read()).value)
  assert.match(data,/MODEL_NO_IMAGE/);assert.ok(data.includes(event.sessionId))
  assert.equal((await h.op('list'))[0].hooks[0].enabled,true)
})

test('投递准入失败不会放行原稿，也不会停用脚本',async t=>{
  const h=await host(t)
  const {sent}=testAgent(h)
  h.services.attachments={async admitEncodedFile(){throw Error('FILE_REJECTED')}}
  await bindSource(h,'input.beforeSubmit','rejected',[
    `const {media,submission}=ctx.get_run()`,
    `submission.send(await media.base64('a.txt','text/plain','YWJj').as_file());return null`,
  ])
  await h.enable()
  assert.equal(await h.op('compose',{event:submission()}),null)
  assert.deepEqual(sent,[])
  assert.match(h.warnings[0],/FILE_REJECTED/)
  assert.equal((await h.op('list'))[0].hooks[0].enabled,true)
})

test('去重表达到容量仍接收新输入，重复提交继续被拦截',async t=>{
  const h=await host(t)
  const submit=event=>h.op('compose',{event})
  for(let i=0;i<8192;i++) await submit(submission())
  const fresh=submission()
  assert.equal((await submit(fresh))?.text,fresh.text)
  assert.equal(await submit(fresh),null)
})
