import type { PromptAfterSendEvent, PromptBeforeSendEvent } from '../shared/hooks.js'
import type { Runtime } from './runtime.js'

// Structural subset of @deepseek-ai/dsh-agent/runtime-types, 0.3.0-rc.4.
interface Block { type: string; text?: string }
interface Message { id: string; role: string; source: { kind: string }; content: readonly Block[] }
interface Agent {
  id: string
  status: 'idle' | 'running'
  inbox: { nextTurn: readonly Message[]; nextStep: readonly Message[] }
  whenIdle(): Promise<void>
  wakeDriver?: () => void
}
interface Step {
  agent: Agent; turn: number; step: number; messages: Message[]; signal: AbortSignal
}
type Decision = { kind: 'reject' } | { kind: 'enter'; messages: Message[]; startsRequestSeries?: true }
type Dispose = () => unknown
export interface AgentEvents {
  on(name: 'agent/pre-step', callback: (step: Step, next: () => Promise<Decision>) => Promise<Decision>): Dispose
  on(name: 'session/event', callback: (session: {id: string}, event: {type: string; data: unknown}) => void): Dispose
  on(name: 'agent/assistant-stream', callback: (event: {agent: {id: string}; frame: {type: string; turn?: number; step?: number}}) => void): Dispose
}

function userMessage(value: unknown): value is Message {
  if (!value || typeof value !== 'object' || !('role' in value) || value.role !== 'user' ||
    !('id' in value) || typeof value.id !== 'string' || !('source' in value) || !value.source ||
    typeof value.source !== 'object' || !('kind' in value.source) || value.source.kind !== 'user') return false
  return 'content' in value && Array.isArray(value.content) && value.content.every((block: unknown) =>
    !!block && typeof block === 'object' && 'type' in block && typeof block.type === 'string' &&
    (block.type !== 'text' || ('text' in block && typeof block.text === 'string')))
}
const textOf = (msg: Message) => msg.content.filter(b => b.type === 'text').map(b => b.text).join('')

function updateText(msg: Message, text: string): Message {
  if (text === textOf(msg)) return msg
  const content: Block[] = []
  let changed = false
  for (const block of msg.content) {
    if (block.type !== 'text') content.push(block)
    else if (!changed) {
      content.push(Object.freeze({ ...block, text }))
      changed = true
    }
  }
  if (!changed) content.push(Object.freeze({ type: 'text', text }))
  return Object.freeze({ ...msg, content: Object.freeze(content) })
}

export function listen(ctx: AgentEvents, runtime: Runtime, warn: (error: unknown) => void) {
  // Only track messages actually appended by an admitted step. A retry starts a new
  // stream without a new user/message; a tool continuation has no user prompt.
  let active = true
  const pending = new Map<string, { turn: number; step: number; ids: Set<string>; messages: Message[] }>()
  const offBefore = ctx.on('agent/pre-step', async (input, next) => {
    const { agent, turn, step, signal } = input
    const sessionId = agent.id
    pending.delete(sessionId)
    const fresh = new Set(input.messages.filter(m => userMessage(m) && m.content.length > 0).map(m => m.id))
    const decision = await next()
    if (decision.kind !== 'enter' || !fresh.size || signal.aborted) return decision
    const messages: Message[] = []
    let dropped = 0
    for (const msg of decision.messages) {
      if (!fresh.has(msg.id) || !userMessage(msg)) { messages.push(msg); continue }
      const event: PromptBeforeSendEvent = { type: 'prompt.beforeSend', sessionId, turn, step,
        messageId: msg.id, text: textOf(msg), timestamp: Date.now() }
      const result = await runtime.run(event, signal).catch(error => { warn(error); return event })
      if (result === null) { dropped++; continue }
      messages.push(updateText(msg, result.text))
    }
    if (signal.aborted) return decision
    // The loop may append a runtime-context snapshot. It must not start a turn
    // by itself when the last real input was intercepted.
    if (dropped && !messages.some(msg => fresh.has(msg.id)) && input.messages.every(userMessage)) {
      // rc.4 parks the entire inbox on an empty *first* step. Resume only an
      // already-pending human turn once idle. Never dequeue/re-submit a prompt.
      if (step === 1 && typeof agent.wakeDriver === 'function') {
        void agent.whenIdle().then(() => {
          if (!active || signal.aborted || agent.status !== 'idle') return
          if (agent.inbox.nextTurn.some(userMessage) || agent.inbox.nextStep.some(userMessage)) agent.wakeDriver?.()
        }).catch(warn)
      }
      return { ...decision, messages: [] }
    }
    pending.set(sessionId, { turn, step, ids: fresh, messages: [] })
    return { ...decision, messages }
  })
  const offAppend = ctx.on('session/event', (session, event) => {
    const batch = pending.get(session.id)
    if (!batch) return
    if (event.type === 'user/message' && userMessage(event.data) && batch.ids.delete(event.data.id)) batch.messages.push(event.data)
    if (event.type === 'step/end' || event.type === 'turn/end') pending.delete(session.id)
  })
  const offAfter = ctx.on('agent/assistant-stream', ({ agent, frame }) => {
    if (frame.type !== 'start') return
    const batch = pending.get(agent.id)
    if (!batch || batch.step !== frame.step || batch.turn !== frame.turn) return
    pending.delete(agent.id)
    for (const msg of batch.messages) {
      const event: PromptAfterSendEvent = { type: 'prompt.afterSend', sessionId: agent.id,
        turn: batch.turn, step: batch.step, messageId: msg.id, timestamp: Date.now(), text: textOf(msg) }
      void runtime.run(event).catch(warn)
    }
  })
  return () => { active = false; offAfter(); offAppend(); offBefore(); pending.clear() }
}
