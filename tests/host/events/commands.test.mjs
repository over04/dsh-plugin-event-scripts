import { test } from 'node:test'
import assert from 'node:assert/strict'
import { host, name } from '../fixtures/workspace.mjs'
import { input, submission, testAgent } from '../fixtures/agent.mjs'

test('脚本命令独立注册，保留参数与附件，拒绝重放，停用后注销', async t=>{
  const live=new Map()
  const commands={
    list:()=>[{name:'goal',description:'目标',input:{attachments:true}}],
    register(definition){live.set(definition.name,definition);return ()=>live.delete(definition.name)},
  }
  const h=await host(t,{commands})
  const {agent,sent}=testAgent(h)
  const fields={event:'command.invoked',commandName:'review',filename:'review',name:'审阅附件'}
  const {entry,catalog}=await h.op('add',fields)
  await assert.rejects(h.op('add',{...fields,filename:'other'}),/已绑定/)
  await assert.rejects(h.op('add',{...fields,commandName:'/not-valid'}),/命令名称/)
  const file=await h.op('read',{path:entry})
  await h.op('save',{...file,text:[
    `import { Content, type Handler } from 'dsh-event-scripts'`,
    `const handler: Handler<'command.invoked'> = async (event,ctx)=>{`,
    `  const {submission}=ctx.get_run()`,
    `  const call=await ctx.get_session().commands.parse('/goal  demo')`,
    `  if (event.rawInput!=='  start'||call?.raw_input!=='  demo') return {kind:'error',text:'参数无效'}`,
    `  submission.send(new Content('处理',...submission.content.get_attachments()));return null`,
    `}`,`export default handler`,
  ].join('\n')})
  await h.enable()
  const invoke=live.get('review').handler
  const args={agent,rawInput:'  start',signal:new AbortController().signal,commandId:'r1',attachments:[{type:'file',attachment:{attachmentId:'f',name:'a.pdf',bytes:1}}]}
  assert.equal((await invoke(args)).kind,'success',JSON.stringify(h.warnings))
  assert.equal((await invoke(args)).kind,'error')
  assert.deepEqual((await invoke({...args,commandId:'r2',rawInput:''})),{kind:'error',text:'参数无效'})
  assert.equal(sent.length,1);assert.equal(sent[0].source.kind,name);assert.equal(sent[0].content[1].attachment.name,'a.pdf')
  await h.op('enable',{hookId:catalog[0].hooks[0].id,enabled:false})
  assert.equal(live.size,0)
})
