import {test} from 'node:test'
import assert from 'node:assert/strict'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import ts from 'typescript'
import {events,eventNames} from '../../../src/shared/events.ts'
import {host,name} from '../fixtures/workspace.mjs'

const variables={namespace:'test',session:{turn:0},workspace:{enabled:true},global:{threshold:0.9}}

test('全部事件：实际生成的 Context、沙箱方法、所属对象与可见变量一致',async t=>{
  const h=await host(t)
  const root=join(h.home,'data',name)
  const {simulate}=await import(pathToFileURL(join(root,'node_modules/dsh-event-scripts/index.js')))
  const file=join(root,'probe.mts')
  const source=[
    "import type { ContextMap, Handler, Session, VariableSchema } from 'dsh-event-scripts'",
    'declare const contexts:ContextMap',
    "const schema={namespace:'cache',session:{turn:0},workspace:{on:true},global:{rate:0.9,values:[] as string[]}} satisfies VariableSchema",
    "const handler:Handler<'usage.stepRecorded'> = async (event,ctx)=>{",
    '  const s:Session=ctx.get_session()',
    "  if (s.kind==='project') s.project.root.path",
    '  const step=ctx.get_session().turn.step',
    '  const vars=ctx.get_vars(schema)',
    '  const threshold:number=await vars.global.rate.get()' ,
    '  await vars.session.turn.set_if_greater(ctx.get_turn().number)',
    '  await vars.workspace.on.toggle()',
    "  await vars.global.values.push('token')",
    "  if (event.usage.cache.kind==='known') ctx.get_client().notify(String(event.usage.cache.rate))",
    '  // @ts-expect-error 观察事件不能投递',
    '  ctx.get_submission()',
    '  // @ts-expect-error 按步骤汇总的事件不关联单次尝试',
    '  ctx.get_attempt()',
    '  // @ts-expect-error 变量类型错误',
    "  vars.global.rate.set('0.9')",
    '  // @ts-expect-error 错误的数组元素类型',
    '  vars.global.values.push(false)',
    '  // @ts-expect-error 字段未声明',
    '  vars.session.missing.get()',
    '  // @ts-expect-error 布尔值不能累加',
    '  vars.workspace.on.increment()',
    '}',
    '// @ts-expect-error 工作区事件没有会话作用域',
    "contexts['workspace.created'].get_vars(schema).session",
    '// @ts-expect-error 已关闭项目只有摘要',
    "contexts['project.closed'].get_project().root",
    "contexts['project.sessionAdded'].get_vars(schema).session.turn.get()",
  ].join('\n')
  const options={strict:true,noEmit:true,module:ts.ModuleKind.NodeNext,target:ts.ScriptTarget.ES2022,types:[]}
  const compiler=ts.createCompilerHost(options)
  const read=compiler.readFile
  compiler.readFile=p=>p===file?source:read(p)
  const program=ts.createProgram([file],options,compiler)
  assert.deepEqual(ts.getPreEmitDiagnostics(program).map(d=>ts.flattenDiagnosticMessageText(d.messageText,' ')),[])
  const checker=program.getTypeChecker()
  const node=program.getSourceFile(file).statements[1].declarationList.declarations[0]
  const map=checker.getTypeAtLocation(node)
  assert.equal(map.getProperties().length,eventNames.length)
  for (const type of eventNames) {
    const spec=events[type]
    const keys=checker.getTypeOfSymbolAtLocation(map.getProperty(type),node).getProperties().map(p=>p.name).sort()
    const event={type,timestamp:1,sessionId:'s',workspaceId:'w',projectId:'p',messageId:'m',text:'text'}
    if (spec.fields.includes('turn:number')) event.turn=4
    if (spec.fields.includes('step:number')) event.step=2
    if (spec.fields.includes('attemptId:string')) event.attemptId='a'
    if (spec.fields.includes('usage:Usage')) event.usage={input_tokens:10,output_tokens:1,total_tokens:101,cached_input_tokens:90,cache_write_tokens:0,reasoning_tokens:null,partial:false}
    await simulate(async(e,ctx)=>{
      assert.deepEqual(Object.keys(ctx).sort(),keys,type)
      for (const key of keys) if (key!=='get_vars') assert.ok(ctx[key](),type+' '+key)
      assert.equal('session' in ctx.get_vars(variables),['member','session'].includes(spec.scope),type)
      assert.equal(!!ctx.get_turn,'turn' in e,type)
      assert.equal(!!ctx.get_step,'step' in e,type)
      assert.equal(!!ctx.get_attempt,'attemptId' in e,type)
      if (ctx.get_step) assert.equal(ctx.get_step(),ctx.get_session().turn.step)
      if (ctx.get_attempt) assert.equal(ctx.get_attempt(),ctx.get_step().attempt)
      if (ctx.get_message) assert.equal(ctx.get_message(),ctx.get_session().message)
      if (ctx.get_submission) assert.equal(ctx.get_submission(),ctx.get_run().submission)
      if (ctx.get_workspace) assert.equal(ctx.get_workspace().id,e.workspaceId)
      if (ctx.get_session_ref) assert.equal(ctx.get_session_ref().id,e.sessionId)
    },event)
  }
})
