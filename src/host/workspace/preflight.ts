import {configSchema,validateSettings} from '../../shared/studio.js'
import {values} from '../../shared/protocol.js'
import {fingerprint} from './audit.js'
import {sdkRevision} from './archive.js'
import { watch } from 'node:fs'
import { setTimeout as delay } from 'node:timers/promises'
import { readFile } from 'node:fs/promises'
import { z } from 'zod'
import { problem, type Hook } from '../../shared/protocol.js'
import { compileProject } from '../isolation/worker.js'
import type { DebugLogs } from '../diagnostics/logs.js'
import type { WorkspaceDisk, Definition } from './disk.js'
import { replace } from './files.js'

const output=z.array(z.strictObject({id:z.uuid(),config:configSchema,code:z.string().min(1).max(8*1024*1024)}))
export const checks=z.strictObject({failures:z.array(z.strictObject({id:z.uuid(),error:z.string()})),verified:output})
const artifact=z.array(z.strictObject({id:z.uuid(),entry:z.string(),event:z.string(),settings:values,code:z.string().min(1).max(8*1024*1024)}))
const savedBuild=z.object({revision:z.string(),sdk:z.string(),modules:artifact})
interface Build { revision:string;controller:AbortController; modules:Map<string,z.infer<typeof artifact>[number]> }

/** A workspace has exactly one watcher and one approved build, or neither. */
export class Preflight {
  private running=new Map<string,Build>()
  constructor(private disk:WorkspaceDisk, private logs:DebugLogs, private invalidated:(id:string,reason:string)=>void) {}

  get(id:string,hook:Hook) {
    const build=this.running.get(id)
    const module=build?.modules.get(hook.id)
    if (build && module && module.entry===hook.entry && module.event===hook.event) {
      return {code:module.code,settings:module.settings,signal:build.controller.signal}
    }
  }
  version(id:string){return this.running.get(id)?.revision}
  generation(id:string) {return this.running.get(id)?.controller.signal}
  live(id:string) {return this.running.has(id)}
  close(id:string) {
    const build=this.running.get(id)
    this.running.delete(id)
    build?.controller.abort()
  }
  dispose() {for (const id of this.running.keys()) this.close(id)}

  // Install the watch BEFORE compilation. A concurrent edit cancels this exact generation.
  async start(ws:Definition,restore:boolean,signal:AbortSignal) {
    // FSEvents can deliver the previous atomic save to a just-opened subscription.
    // Let its coalescing window finish before opening the watch and reading any input.
    if (process.platform==='darwin') await delay(80,undefined,{signal})
    const root=await this.disk.base(ws.id)
    signal.throwIfAborted()
    const build:Build={revision:'',controller:new AbortController(),modules:new Map()}
    const lifetime=AbortSignal.any([signal,build.controller.signal])
    let interruption:string|undefined
    const invalidate=(reason:string)=>{
      if (this.running.get(ws.id)!==build) return
      interruption=reason
      this.close(ws.id)
      this.invalidated(ws.id,reason)
    }
    this.running.set(ws.id,build)
    try {
      const watcher=watch(root,{recursive:true,persistent:false,signal:lifetime},(_,file)=>invalidate('项目文件已变更：'+(file??ws.name)))
      watcher.on('error',error=>invalidate('目录监听失败：'+problem(error)))
      watcher.on('close',()=>{if (!lifetime.aborted) invalidate('目录监听已中断')})
      const path=await this.disk.artifact(ws.id)
      const hooks=ws.hooks.filter(h=>h.enabled)
      if (restore) {
        // Never compile edits made while the Host was stopped without an explicit enable.
        const saved=savedBuild.parse(JSON.parse(await readFile(path,'utf8')))
        if(saved.sdk!==sdkRevision)throw Error('SDK 已更新，请重新检查并开启')
        build.revision=saved.revision
        for (const module of saved.modules) build.modules.set(module.id,module)
      } else {
        const result=hooks.length ? checks.parse(await compileProject(root,hooks,lifetime))
          : {failures:[],verified:[]}
        for (const h of hooks) {
          delete h.error
          const failure=result.failures.find(issue=>issue.id===h.id)
          if (failure) {
            h.error=failure.error.slice(0,1000)
            this.logs.append(ws,h,'compile','error',h.error)
          }
        }
        if (result.failures.length) throw Error('编译失败：'+result.failures[0].error)
        for (const {id,code,config} of result.verified) {
          const h=hooks.find(item=>item.id===id)!
          build.modules.set(id,{id,entry:h.entry,event:h.event,code,settings:validateSettings(config,h.settings)})
        }
        lifetime.throwIfAborted()
        build.revision=await fingerprint(this.disk,ws)
        lifetime.throwIfAborted()
        await replace(path,JSON.stringify({sdk:sdkRevision,revision:build.revision,modules:[...build.modules.values()]}))
      }
      lifetime.throwIfAborted()
      if (hooks.some(h=>!this.get(ws.id,h))) throw Error('缺少已确认的构建产物，请重新开启')
      ws.enabled=true
    } catch(error) {
      this.close(ws.id)
      ws.enabled=false
      throw interruption?Error(interruption):error
    }
  }
}
