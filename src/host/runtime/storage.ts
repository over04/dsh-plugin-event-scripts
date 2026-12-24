import {randomUUID} from 'node:crypto'
import {lstat, readFile, rename, writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {dshPath} from '@deepseek-ai/dsh-home-paths'
import {z} from 'zod'
import { hasSessionId, workspaceEvent } from '../../shared/events.js'
import { evaluateVariable, variableKey, variableOps, scopes } from '../../shared/variables.js'
import {plugin} from '../../shared/protocol.js'
import type {Store} from '../workspace/store.js'
import type {Snapshot} from '../../shared/wire.js'

const selector=z.object({owner:z.enum(['hook','session','project']),kind:z.enum(['state','cache']),key:z.string().min(1).max(256)})
const file=z.object({id:z.uuid()})
const condition=z.strictObject({if_version:z.uuid().nullable()})
export const rpc=z.discriminatedUnion('op',[
  z.strictObject({op:z.literal('variable'),scope:z.enum(scopes),namespace:z.string().min(1).max(128),
    key:z.string().min(1).max(256),initial:z.json(),action:z.enum(variableOps),args:z.array(z.json()).max(2)}),
  file.extend({op:z.literal('list')}),file.extend({op:z.literal('read'),path:z.string().max(800)}),
  selector.extend({op:z.enum(['has','get'])}),
  selector.extend({op:z.literal('set'),value:z.json(),options:z.union([condition,z.strictObject({ttl_ms:z.int().positive().max(86400000)})]).optional()}),
  selector.extend({op:z.literal('delete'),options:condition.optional()}),
])
const entry=z.object({key:z.string(),value:z.json(),version:z.uuid()})
type Item=z.infer<typeof entry> & {expires?:number}

/** One writer per plugin. Paths, owner and permission come from the live binding, not the script. */
export class Storage {
  private readonly path=join(dshPath('data',plugin),'state.json')
  private readonly profile=process.env.DSH_PROFILE || 'default'
  private cache=new Map<string,Item>()
  private states?:Map<string,Item>
  private tail:Promise<unknown>=Promise.resolve()
  private async load() {
    if (this.states) return this.states
    try {
      const info=await lstat(this.path)
      if (!info.isFile() || info.size>8388608) throw Error('状态文件无效')
      const pairs=z.array(z.tuple([z.string(),entry])).parse(JSON.parse(await readFile(this.path,'utf8')))
      return this.states=new Map<string,Item>(pairs)
    } catch (error) {
      if (!(error instanceof Error && 'code' in error && error.code==='ENOENT')) throw error
      return this.states=new Map<string,Item>()
    }
  }
  private serial<T>(operation:()=>Promise<T>) {
    const result=this.tail.then(operation)
    this.tail=result.catch(()=>{})
    return result
  }

  private async commit(next:Map<string,Item>,cache:boolean,signal:AbortSignal) {
    const json=JSON.stringify([...next])
    if (Buffer.byteLength(json)>8388608 || next.size>8192) throw Error('STORAGE_FULL')
    signal.throwIfAborted()
    if (cache) {this.cache=next;return}
    const temp=this.path+'.'+randomUUID()
    await writeFile(temp,json,{flag:'wx',mode:0o600})
    await rename(temp,this.path)
    this.states=next
  }

  /** DSH rc.4 has no delete event. Reconcile saved session keys when persistence mounts.
   * Ignore transient errors; do not block script writes while asking the backend. */
  async reconcile(stat:(id:string)=>Promise<unknown>,signal:AbortSignal) {
    const snapshot=await this.serial(()=>this.load())
    const sessions=new Map<string,string[]>()
    for (const id of snapshot.keys()) {
      const parts:unknown=JSON.parse(id)
      if (!Array.isArray(parts) || parts[0]!=='variable' || parts[1]!==this.profile || parts[2]!=='session') continue
      const keys=sessions.get(parts[3])??[]
      keys.push(id);sessions.set(parts[3],keys)
    }
    const missing:string[]=[]
    for (const [sid,keys] of sessions) {
      if (signal.aborted) return
      try {await stat(sid)} catch (error) {
        if (error instanceof Error && error.name==='SessionPersistenceNotFoundError') missing.push(...keys)
      }
    }
    if (!missing.length || signal.aborted) return
    await this.serial(async()=>{
      const records=await this.load(), next=new Map(records)
      for (const id of missing) if (records.get(id)===snapshot.get(id)) next.delete(id)
      if (next.size!==records.size) await this.commit(next,false,signal)
    })
  }

  variables(){return this.serial(async()=>{
    const rows=[]
    for(const [key,item] of await this.load()){
      const parts:unknown=JSON.parse(key)
      if(!Array.isArray(parts)||parts[0]!=='variable'||parts[1]!==this.profile)continue
      const [, ,scope,owner,namespace,name]=parts
      rows.push({key,version:item.version,scope,owner,namespace,name,value:item.value,bytes:Buffer.byteLength(JSON.stringify(item.value)),...this.meta.get(key)})
    }
    return rows
  })}
  private meta=new Map<string,{initial:unknown;writers:string[];conflict:boolean}>()
  reset(entries:{key:string;version:string}[],signal:AbortSignal){return this.serial(async()=>{
    const next=new Map(await this.load())
    for(const {key,version} of entries){
      const parts:unknown=JSON.parse(key)
      if(!Array.isArray(parts)||parts[0]!=='variable'||parts[1]!==this.profile||next.get(key)?.version!==version)throw Error('变量已变化，请刷新')
      next.delete(key)
    }
    await this.commit(next,false,signal);for(const {key} of entries)this.meta.delete(key);return true
  })}
  purge(id:string,signal:AbortSignal){return this.serial(async()=>{
    const next=new Map(await this.load())
    for(const map of [next,this.cache])for(const key of map.keys()){
      const parts:unknown=JSON.parse(key)
      if(Array.isArray(parts)&&(parts[0]===id||(parts[0]==='variable'&&parts[1]===this.profile&&parts[2]==='workspace'&&parts[3]===id))){map.delete(key);this.meta.delete(key)}
    }
    await this.commit(next,false,signal)
  })}

  async call(store:Store,s:Snapshot,sessionId:string|undefined,body:string,signal:AbortSignal) {
    const action=rpc.parse(JSON.parse(body))
    signal.throwIfAborted()
    if (action.op==='list'||action.op==='read') {
      // Both ids come from this invocation, never from a user-supplied workspace selector.
      const target=workspaceEvent(s.type) ? s.target?.id : undefined
      if (action.id!==s.workspace.id && action.id!==target) throw Error('WORKSPACE_DENIED')
      return action.op==='list' ? store.tree(action.id) : (await store.read(action.id,action.path)).text
    }
    return this.serial(async()=>{
      signal.throwIfAborted()
      if (action.op==='variable') {
        const id=variableKey(action,this.profile,s.workspace.id,hasSessionId(s.type)?sessionId:undefined)
        const records=await this.load(), old=records.get(id)
        if(this.meta.size<8192||this.meta.has(id)){
          const info=this.meta.get(id)??{initial:action.initial,writers:[] as string[],conflict:false}
          info.conflict ||= JSON.stringify(info.initial)!==JSON.stringify(action.initial)
          const source=s.workspace.name+' / '+s.hook.name
          if(!info.writers.includes(source)&&info.writers.length<20)info.writers.push(source)
          this.meta.set(id,info)
        }
        const change=evaluateVariable(action,old?.value)
        if (change.write!==undefined || (change.remove && old)) {
          const next=new Map(records)
          if (change.remove) next.delete(id)
          else if (change.write!==undefined) {
            if (Buffer.byteLength(JSON.stringify(change.write))>65536) throw Error('VARIABLE_TOO_LARGE')
            next.set(id,{key:action.key,value:change.write,version:randomUUID()})
          }
          await this.commit(next,false,signal)
        }
        return change.result
      }
      if (action.owner==='session'&&!sessionId) throw Error('SESSION_UNAVAILABLE')
      if (action.owner==='project'&&!s.project) throw Error('PROJECT_UNAVAILABLE')
      const resource=action.owner==='project'?s.project?.id:action.owner==='session'?sessionId:null
      const id=JSON.stringify([s.workspace.id,s.hook.id,action.owner,resource,action.key])
      const cache=action.kind==='cache'
      const records=cache?this.cache:await this.load()
      const now=Date.now()
      if (cache) for (const [k,v] of records) if ((v.expires??0)<=now) records.delete(k)
      const old=records.get(id)
      if (action.op==='get') return old??null
      if (action.op!=='set' && action.op!=='delete') return !!old
      if (!s.writable) throw Error('READ_ONLY')
      const options=action.options
      if (options && 'if_version' in options && (old?.version??null)!==options.if_version) throw Error('STALE_REVISION')
      const ttl=options && 'ttl_ms' in options ? options.ttl_ms : undefined
      if (action.op==='set' && (cache!==Boolean(ttl))) throw Error('INVALID_EXPIRY')
      if (!old && action.op==='delete') return false
      const next=new Map(records)
      const value=action.op==='set'?{key:action.key,value:action.value,version:randomUUID(),...(ttl?{expires:now+ttl}:{})}:null
      if (value) next.set(id,value); else next.delete(id)
      await this.commit(next,cache,signal)
      return value??true
    })
  }
}
