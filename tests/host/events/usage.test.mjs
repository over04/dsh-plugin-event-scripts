import {test} from 'node:test'
import assert from 'node:assert/strict'
import {host,bindSource} from '../fixtures/workspace.mjs'
import {message,testAgent} from '../fixtures/agent.mjs'

test('用量结算直接通知来源会话，按轮去重；全局脚本通知不冒充宿主诊断', {timeout:15000},async t=>{
  const h=await host(t)
  const {agent,pre,append}=testAgent(h)
  const file=await h.add('usage.stepRecorded','cache-warning')
  const text=[
    "import type { Handler, VariableSchema } from 'dsh-event-scripts'",
    "",
    "const variables = {",
    "  namespace: 'cache-monitor',",
    "  session: { lastWarnedTurn: 0 },",
    "  global: { threshold: 0.9, totalWarnings: 0 },",
    "} satisfies VariableSchema",
    "",
    "const handler: Handler<'usage.stepRecorded'> = async (event, ctx) => {",
    "  const {session,global}=ctx.get_vars(variables)",
    "  const cache=event.usage.cache",
    "  if (event.turn<=3 || cache.kind!=='known') return",
    "  if (cache.rate>=await global.threshold.get()) return",
    "  if (!await session.lastWarnedTurn.set_if_greater(event.turn)) return",
    "  ctx.get_client().notify(`第 ${event.turn} 轮缓存命中率 ${(cache.rate*100).toFixed(1)}%`, {level:'warning'})",
    "  await global.totalWarnings.increment()",
    "}",
    "",
    "export default handler",
  ].join('\n')
  await h.op('save',{path:file.path,revision:file.revision,text})
  await bindSource(h,'workspace.renamed','barrier',[
    "const v=ctx.get_vars({namespace:'cache-monitor',global:{totalWarnings:0}})",
    "ctx.get_client().notify('count:'+await v.global.totalWarnings.get())",
  ])
  await h.enable()
  const stream=(await h.notices()).body.getReader()
  await stream.read()
  const read=async()=>JSON.parse(new TextDecoder().decode((await stream.read()).value).slice(6))
  const step=(turn,step,read)=>{
    append('step/start',{turn,step})
    append('assistant/message',{turn,step,message:{id:`${turn}-${step}`,role:'assistant',content:[]},
      usage:{inputTokens:90-(read??0),cacheReadTokens:read,cacheWriteTokens:10,totalTokens:105,outputTokens:5}})
    append('step/end',{turn,step})
  }
  await pre([message('early')],3);step(3,1,20)
  await pre([message('alert')],4)
  step(4,1,90);step(4,2,undefined);step(4,3,85);step(4,4,40)
  assert.deepEqual(await read(),{sessionId:agent.id,level:'warning',text:'第 4 轮缓存命中率 85.0%'})
  await h.op('rename',{name:'工作区改名'})
  assert.deepEqual(await read(),{sessionId:null,script:true,level:'info',text:'count:1'})
  await stream.cancel()
  assert.deepEqual(h.warnings,[])
})
