import { bindVariables } from './variables.js'
import { hasSessionId } from '../shared/events.js'
import type { VariableSchema, Cache, Entry, Json, Store, StoreView } from '../shared/hooks.js'
import type { Snapshot, WorkspaceData } from '../shared/wire.js'
import { collection, freeze, readonly } from './domain/values.js'

export interface Transport {
  post(payload:string):void
  request(payload:string):Promise<string>
}

export function resources(s:Snapshot,transport:Transport) {
  const request=async <T>(op:string,args:object):Promise<T>=>{
    const reply=JSON.parse(await transport.request(JSON.stringify({op,...args})))
    if (reply.error) throw Error(reply.error)
    return readonly(reply.result)
  }
  const owner=(owner:'hook'|'session'|'project')=>{
    const store=(kind:'cache'|'state'):StoreView|Store|Cache=>{
      const read={
        get:(key:string)=>request<Entry|null>('get',{owner,kind,key}),
        has:async(key:string)=>(await read.get(key))!==null,
      }
      if (!s.writable) return freeze(read)
      return freeze({...read,
        set:(key:string,value:Json,options?:object)=>request<Entry>('set',{owner,kind,key,value,options}),
        delete:(key:string,options?:object)=>request<boolean>('delete',{owner,kind,key,options}),
      })
    }
    return {state:store('state'),cache:store('cache')}
  }
  function workspace(data:WorkspaceData) {
    const root=freeze({path:data.root,
      list:()=>request('list',{id:data.id}),
      async get_file(path:string) {
        const text=await request<string>('read',{id:data.id,path})
        return freeze({path,async read_text(){return text}})
      },
    })
    return freeze({...data,root,hooks:collection(data.hooks,h=>h.id)})
  }
  const ws=workspace(s.workspace)
  const target=s.target?.id===ws.id ? ws : s.target && workspace(s.target)
  const hook=freeze({...s.hook,workspace:ws,...owner('hook')})
  const logAt=(level:string)=>(text:string)=>transport.post(JSON.stringify({kind:'log',level,text:String(text).slice(0,4096)}))
  const log=freeze({info:logAt('info'),warn:logAt('warn'),error:logAt('error')})
  const client=freeze({notify(text:string,{level='info',hold_ms}:{level?:string;hold_ms?:number}={}){
    transport.post(JSON.stringify({kind:'notify',text:String(text).trim().slice(0,500),level,holdMs:hold_ms}))
  }})
  const variables=(schema:VariableSchema)=>bindVariables(schema,hasSessionId(s.type),request)
  return {owner,hook,target,client,log,variables}
}
