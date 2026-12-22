import {randomUUID} from 'node:crypto'
import {lstat, readFile, rename, writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {dshPath} from '@deepseek-ai/dsh-home-paths'
import {z} from 'zod'
import { workspaceEvent } from '../../shared/events.js'
import {plugin} from '../../shared/protocol.js'
import type {Store} from '../workspace/store.js'
import type {Snapshot} from '../../shared/wire.js'

const selector=z.object({owner:z.enum(['hook','session','project']),kind:z.enum(['state','cache']),key:z.string().min(1).max(256)})
const file=z.object({id:z.uuid()})
const condition=z.strictObject({if_version:z.uuid().nullable()})
const rpc=z.discriminatedUnion('op',[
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
  async call(store:Store,s:Snapshot,sessionId:string|undefined,body:string,signal:AbortSignal) {
    const action=rpc.parse(JSON.parse(body))
    signal.throwIfAborted()
    if (action.op==='list'||action.op==='read') {
      // Both ids come from this invocation, never from a user-supplied workspace selector.
      const target=workspaceEvent(s.type) ? s.target?.id : undefined
      if (action.id!==s.workspace.id && action.id!==target) throw Error('WORKSPACE_DENIED')
      return action.op==='list' ? store.tree(action.id) : (await store.read(action.id,action.path)).text
    }
    const operation=async()=>{
      signal.throwIfAborted()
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
      const json=JSON.stringify([...next])
      if (Buffer.byteLength(json)>8388608 || next.size>8192) throw Error('STORAGE_FULL')
      signal.throwIfAborted()
      if (cache) this.cache=next
      else {
        const temp=this.path+'.'+randomUUID()
        await writeFile(temp,json,{flag:'wx',mode:0o600})
        await rename(temp,this.path)
        this.states=next
      }
      return value??true
    }
    const result=this.tail.then(operation)
    this.tail=result.catch(()=>{})
    return result
  }
}
