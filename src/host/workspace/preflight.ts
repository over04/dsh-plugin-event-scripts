import { stat } from 'node:fs/promises'
import { z } from 'zod'
import type { Hook } from '../../shared/protocol.js'
import { workerTask } from '../isolation/worker.js'
import type { DebugLogs } from '../diagnostics/logs.js'
import type { WorkspaceDisk, Definition } from './disk.js'

const checks = z.object({
  failures:z.array(z.object({id:z.uuid(),error:z.string()})),
  verified:z.array(z.object({id:z.uuid(),files:z.array(z.object({path:z.string(),version:z.string()}))})),
})
type Verification = {entry:string; event:Hook['event']; files:z.infer<typeof checks>['verified'][number]['files']}

export class Preflight {
  private checked = new Map<string,Verification>()
  constructor(private disk:WorkspaceDisk, private signal:AbortSignal, private logs:DebugLogs) {}
  forget(id:string) { this.checked.delete(id) }

  async check(items: Definition[], only?: Hook, sessionId?:string) {
    const jobs = items.filter(ws => ws.enabled).map(ws => ({
      root:this.disk.location(ws.id),
      hooks:ws.hooks.filter(h => h.enabled && (!only || only === h)),
    })).filter(job => job.hooks.length)
    if (!jobs.length) return []
    const result = await workerTask({ compile:jobs }, this.signal, 60, value => ({result:checks.parse(value)}))
    this.signal.throwIfAborted()
    const errors = new Map(result.failures.map(issue => [issue.id,issue.error]))
    const verified = new Map(result.verified.map(item => [item.id,item.files]))
    const failures: string[] = []
    for (const ws of items) for (const hook of ws.hooks) {
      const files = verified.get(hook.id)
      if (files) this.checked.set(hook.id,{entry:hook.entry,event:hook.event,files})
      const error = errors.get(hook.id)
      if (!error) continue
      this.checked.delete(hook.id)
      hook.enabled = false
      hook.error = error.slice(0,1000)
      this.logs.append(ws, hook, 'compile', 'error', hook.error, sessionId)
      failures.push(`${ws.name} / ${hook.name}：${hook.error}`)
    }
    return failures
  }

  // Validate only changed code, including local imports edited outside the workbench.
  async fresh(hook:Hook) {
    const cached = this.checked.get(hook.id)
    if (!cached || cached.entry !== hook.entry || cached.event !== hook.event) return false
    for (const file of cached.files) {
      const s = await stat(file.path).catch(() => undefined)
      if ((s ? `${s.size}:${s.mtimeMs}:${s.ctimeMs}` : '') !== file.version) return false
    }
    return true
  }
}
