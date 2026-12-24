import {join} from 'node:path'
import {watch} from 'node:fs'
import {setTimeout as delay} from 'node:timers/promises'
import {revision,type Definition,type WorkspaceDisk} from './disk.js'
import {sdkRevision} from './archive.js'
import {readText,directory,replace} from './files.js'
import {contracts} from './template.js'
import {problem,registry} from '../../shared/protocol.js'
import type {Issue} from '../../shared/studio.js'

export async function fingerprint(disk:WorkspaceDisk,ws:Definition){
  const files=[]
  for(const f of await disk.tree(ws.id))if(!f.directory&&!f.path.startsWith('dist/')){
    try{files.push([f.path,(await disk.read(ws.id,f.path)).revision])}catch(e){files.push([f.path,problem(e)])}
  }
  return revision(JSON.stringify([sdkRevision,files,ws.hooks.map(({id,entry,event,enabled,settings,commandName,rules})=>[id,entry,event,enabled,settings,commandName,rules])]))
}
export async function syncBindings(disk:WorkspaceDisk,ws:Definition){
  const dir=await directory(join(await disk.base(ws.id),'sdk'),true)
  await replace(join(dir,'bindings.d.ts'),contracts(ws.hooks))
}
export async function audit(disk:WorkspaceDisk,ws:Definition){
  const issues:Issue[]=[]
  try{
    const items=registry.parse(JSON.parse(await readText(disk.registry)))
    const saved=items.find(w=>w.id===ws.id)
    if(JSON.stringify(saved)!==JSON.stringify(registry.parse([ws])[0]))issues.push({code:'E_INDEX',message:'宿主与磁盘索引不一致，请核对变更'})
    const seen=new Set<string>()
    for(const w of items)for(const key of [w.id,...w.hooks.flatMap(h=>[h.id,...(h.commandName?[h.commandName]:[])])]){
      if(seen.has(key))issues.push({code:'E_DUPLICATE',message:'标识或命令重复：'+key});seen.add(key)
    }
  }catch(e){issues.push({code:'E_INDEX',message:problem(e)})}
  const seen=new Set<string>()
  for(const h of ws.hooks){
    if(seen.has(h.entry))issues.push({code:'E_DUPLICATE',entry:h.entry,hookId:h.id,message:'重复入口'})
    seen.add(h.entry)
    try{await disk.read(ws.id,h.entry)}catch(e){issues.push({code:'E_ENTRY_MISSING',entry:h.entry,hookId:h.id,message:problem(e)})}
  }
  const sdk=await readText(join(disk.root,'node_modules/dsh-event-scripts/index.d.ts')).catch(()=>null)
  if(!sdk||revision(sdk)!==sdkRevision)issues.push({code:'E_SDK',message:'共享 SDK 缺失或版本不一致'})
  const decl=await disk.read(ws.id,'sdk/bindings.d.ts').catch(()=>null)
  if(decl?.text!==contracts(ws.hooks))issues.push({code:'E_BINDINGS',message:'SDK 绑定声明缺失或过期'})
  if(!ws.hooks.some(h=>h.enabled))issues.push({code:'E_EMPTY',message:'没有勾选的 Hook'})
  return issues
}
export async function guardFiles(root:string,signal:AbortSignal){
  if(process.platform==='darwin')await delay(90,undefined,{signal})
  const control=new AbortController()
  const active=AbortSignal.any([signal,control.signal])
  const watcher=watch(root,{recursive:true,persistent:false,signal:active},()=>control.abort(Error('检查期间文件已变更，请重试')))
  watcher.on('error',e=>control.abort(e))
  return {active,close:()=>control.abort()}
}
