import type { DebugLogs } from '../diagnostics/logs.js'
import type { Definition } from './disk.js'
import type { Preflight } from './preflight.js'

export type Synchronize = () => ReadonlyMap<string,string>

/** Run native registrations under the same write lock that publishes the binding catalog. */
export class Registrations {
  private readonly listeners=new Set<Synchronize>()
  constructor(private preflight:Preflight,private logs:DebugLogs,private notify:(text:string)=>void) {}

  watch(sync:Synchronize,cleanup:()=>void) {
    this.listeners.add(sync)
    return ()=>{this.listeners.delete(sync);cleanup()}
  }

  reconcile(items:Definition[]) {
    let changed=false
    for (const sync of this.listeners) {
      const failures=sync()
      if (!failures.size) continue
      for (const workspace of items) for (const hook of workspace.hooks) {
        const error=failures.get(hook.id)
        if (!error || !hook.enabled) continue
        hook.enabled=false
        hook.error=error.slice(0,1000)
        this.preflight.forget(hook.id)
        this.logs.append(workspace,hook,'runtime','error',hook.error)
        this.notify(`注册失败，已停用 Hook · ${workspace.name} / ${hook.name}：${hook.error}`)
        changed=true
      }
    }
    return changed
  }

  dispose() {this.listeners.clear()}
}
