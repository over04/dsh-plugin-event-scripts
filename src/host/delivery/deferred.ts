import { plugin } from '../../shared/protocol.js'
import type { Agent, Message } from '../platform/types.js'

interface Work {
  signal:AbortSignal
  commits:readonly (()=>void)[]
  wake:boolean
}

const canWake = (m:Message) => m.role==='user' && (m.source.kind==='user'||m.source.kind===plugin)

/** Only one consumer waits on the driver for each session. */
export class DeferredSubmissions {
  private readonly waiting=new Map<string,Work[]>()
  constructor(private warn:(error:unknown)=>void) {}

  schedule(agent:Agent,work:Work) {
    const queue=this.waiting.get(agent.id)
    if (queue) { queue.push(work); return }
    const first=[work]
    this.waiting.set(agent.id,first)
    void this.drain(agent,first).catch(this.warn)
  }

  private async drain(agent:Agent,queue:Work[]) {
    const current=()=>this.waiting.get(agent.id)===queue
    try {
      for (const {signal,commits,wake} of queue) {
        // One followup can start a new driver synchronously. Wait again for the next submission.
        await agent.whenIdle()
        if (!current()) return
        if (signal.aborted) continue
        for (const commit of commits) {
          if (agent.status==='running') await agent.whenIdle()
          if (!current()) return
          if (signal.aborted) break
          try { commit() } catch (error) { this.warn(error) }
        }
        if (wake && current() && !signal.aborted && agent.status==='idle' &&
            (agent.inbox.nextTurn.some(canWake)||agent.inbox.nextStep.some(canWake))) {
          const resume=agent.wake??agent.wakeDriver
          resume?.call(agent)
        }
      }
    } finally {
      if (current()) this.release(agent)
    }
  }

  release(agent:Agent) { this.waiting.delete(agent.id) }
  dispose() { this.waiting.clear() }
}
