import type { Agent } from '../platform/types.js'
import { record } from '../platform/records.js'
import type { Runtime } from '../runtime/dispatch.js'
import { userMessage } from './messages.js'

const capacity=(value:unknown)=>typeof value==='number' && Number.isSafeInteger(value) && value>0 ? value : undefined

/** Driver transitions enclose the turn, and one driver can process multiple turns. */
export class SessionActivity {
  private started?:number
  private root?:string
  private limit?:number

  constructor(private runtime:Runtime,private agent:Agent) {
    this.limit=capacity(record(agent.session?.requestContext?.()).contextWindow)
  }

  status(status:string) {
    if (status==='running') {
      if (this.started!==undefined) return
      this.started=Date.now()
      const inbox=this.agent.inbox
      const human=inbox?.nextStep.find(userMessage) ?? inbox?.nextTurn.find(userMessage)
      if (human) this.admit(human.id)
    } else if (status==='idle') {
      if (this.root) this.publish('idle',Date.now(),this.root)
      this.started=undefined;this.root=undefined
    }
  }

  // If the host already removed the waking item, pre-step supplies its verified origin.
  admit(root:string) {
    if (this.started===undefined || this.root) return
    this.root=root
    this.publish('running',this.started,root)
  }

  private publish(status:'running'|'idle',timestamp:number,root:string) {
    const {agent}=this
    this.runtime.observe({type:'agent.statusChanged',sessionId:agent.id,agentId:agent.id,status,timestamp},{agent,root})
  }

  updateLimit(value:unknown) {
    const previous=this.limit, next=capacity(value)
    if (next!==undefined) this.limit=next
    return {previous,next}
  }
}
