import {compileProject} from './isolation/worker.js'
import {request,samples,assistance} from '../shared/studio.js'
import type {Change,Workspace,Hook} from '../shared/protocol.js'
import type {Store} from './workspace/store.js'
import type {Runtime} from './runtime/dispatch.js'
import {verify} from './workspace/verify.js'

export async function manage(store:Store,runtime:Runtime,data:unknown,signal:AbortSignal){
  const c=request.parse(data)
  switch(c.action){
    case 'assist':{
      if(!/\.m?ts$/.test(c.path)||c.position>c.text.length)throw Error('无效编辑器位置')
      await store.read(c.id,c.path)
      return assistance.parse(await compileProject(await store.disk.base(c.id),[],AbortSignal.any([store.signal,signal]),c))
    }
    case 'doctor':case 'diagnose':case 'verify':case 'test':case 'check':case 'compile':return verify(store,c,runtime.sandbox,signal)
    case 'saveCases':{
      samples.parse(JSON.parse(c.text));const path='tests/events.json'
      return c.revision==='new'?store.createSource(c.id,path,c.text):store.save(c.id,path,c.revision,c.text)
    }
    case 'preview':{
      const ws=store.inspect(c.id),tree=await store.tree(c.id)
      const count=(await runtime.storage.variables()).filter(v=>v.scope==='workspace'&&v.owner===ws.id).length
      return {files:tree.filter(f=>!f.directory).length,commands:ws.hooks.filter(h=>h.commandName).length,hooks:ws.hooks.length,variables:count}
    }
    case 'clear': runtime.logs.clear(c.workspace,c.hook);return true
    case 'metrics':case 'variables':case 'reset':case 'settings':case 'logging':return runtime.inspect(c)
    default:return store.manage(c)
  }
}
export async function change(store:Store,runtime:Runtime,c:Change){
  const before='id' in c ? store.list().find(w=>w.id===c.id) : undefined
  function unbound(target:Workspace,h:Hook) {
    runtime.observe({type:'hook.unbound',workspaceId:target.id,timestamp:Date.now(),hookId:h.id,eventType:h.event,entry:h.entry},{target})
  }
  const result=await store.change(c)
  const target=result.catalog.find(w=>w.id===result.id)
  if (target) {
    const base={workspaceId:target.id,timestamp:Date.now(),name:target.name}
    if (c.op==='create') runtime.observe({...base,type:'workspace.created'},{target})
    if (c.op==='rename' && before?.name!==target.name) runtime.observe({...base,type:'workspace.renamed',previous:before?.name??''},{target})
    if (c.op==='workspace' && before && before.enabled!==target.enabled) runtime.observe({...base,type:target.enabled?'workspace.enabled':'workspace.disabled'},{target})
    const h='hookId' in c ? before?.hooks.find(h=>h.id===c.hookId) : target.hooks.find(h=>h.entry===result.entry)
    if (h) {
      const fact={workspaceId:target.id,timestamp:Date.now(),hookId:h.id,eventType:h.event,entry:h.entry}
      if (c.op==='bind'||c.op==='add') runtime.observe({...fact,type:'hook.bound'},{target})
      if (c.op==='unlink') unbound(target,h)
      if (c.op==='enable' && h.enabled!==c.enabled && target.hooks.some(x=>x.id===h.id && x.enabled===c.enabled)) runtime.observe({...fact,type:c.enabled?'hook.manuallyEnabled':'hook.manuallyDisabled'},{target})
    }
  }

  return result
}
