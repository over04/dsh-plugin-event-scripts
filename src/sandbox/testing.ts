import { invoke } from './sdk.js'
import { canSubmit, workspaceEvent } from '../shared/events.js'
import { cacheOf, usageOf } from '../host/platform/usage.js'
import { evaluateVariable, variableKey } from '../shared/variables.js'
import type { ScriptEvent } from '../shared/hooks.js'
import type { SandboxInput } from '../shared/wire.js'
export { Content } from './sdk.js'

/** Project-local fixture: no DSH connection, persistence, notifications or deliveries. */
export async function simulate(handler:unknown, input:ScriptEvent, options:{variables?:Map<string,unknown>;workspaceId?:string}={}) {
  const variables=options.variables??new Map<string,unknown>()
  const event=structuredClone(input)
  const hook={id:'test-hook',name:'test',entry:'test.ts',enabled:true,event:event.type}
  const workspace={id:options.workspaceId??'test-workspace',name:'Test',root:'.',enabled:true,hooks:[hook]}
  const sessionId='sessionId' in event ? event.sessionId : undefined
  if ('usage' in event && !event.usage.cache) Object.assign(event.usage,{cache:cacheOf(event.usage)})
  const usage='usage' in event ? event.usage : usageOf(null)
  const data:SandboxInput={event,snapshot:{
    id:'test-run',root_id:'test-root',deadline_ms:Date.now()+15000,type:event.type,hook,workspace,
    target:workspaceEvent(event.type)&&'workspaceId' in event?{...workspace,id:event.workspaceId}:undefined,commands:[],providers:[],model:null,
    project:{id:'projectId' in event?event.projectId:'test-project',name:'Test',path:'.',members:sessionId?[sessionId]:[]},
    parts:'text' in event?[event.text]:[],canSend:canSubmit(event.type),writable:canSubmit(event.type),
    history:{messages:[],usage,limit:null,turns:'turn' in event?[{number:event.turn,usage,steps:'step' in event?
      [{number:event.step,model:null,usage,attempts:'attemptId' in event?[{id:event.attemptId,usage:event.type==='stream.usage'?usage:null}]:[]}]:[]}]:[]},
  }}
  const effects:unknown[]=[]
  const values=new Map<string,unknown>()
  const output=JSON.parse(await invoke(data,{
    post:body=>effects.push(JSON.parse(body)),
    async request(body) {
      const op=JSON.parse(body)
      if (op.op==='variable') {
        const id=variableKey(op,'test',workspace.id,sessionId)
        const change=evaluateVariable(op,variables.get(id))
        if (change.remove) variables.delete(id)
        if (change.write!==undefined) variables.set(id,change.write)
        if (change.remove || change.write!==undefined) effects.push(op)
        return JSON.stringify({result:change.result})
      }
      const key=JSON.stringify([op.owner,op.kind,op.key])
      switch(op.op) {
        case 'get': return JSON.stringify({result:values.get(key)??null})
        case 'list': return JSON.stringify({result:[]})
        case 'set': {
          const result={key:op.key,value:op.value,version:crypto.randomUUID()}
          values.set(key,result);effects.push(op);return JSON.stringify({result})
        }
        case 'delete': effects.push(op);return JSON.stringify({result:values.delete(key)})
        default: throw Error('模拟环境不读取真实工作区')
      }
    },
  },async()=>({default:handler})))
  if (output.kind==='exception') throw Error(output.text)
  return {value:output.value,plan:output.plan,effects}
}
