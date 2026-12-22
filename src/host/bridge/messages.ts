import type { Block, Message } from '../platform/types.js'

export function userMessage(value: unknown): value is Message {
  if (!value || typeof value !== 'object' || !('role' in value) || value.role !== 'user' ||
    !('id' in value) || typeof value.id !== 'string' || !('source' in value) || !value.source ||
    typeof value.source !== 'object' || !('kind' in value.source) || value.source.kind !== 'user') return false
  return 'content' in value && Array.isArray(value.content) && value.content.every((block: unknown) =>
    !!block && typeof block === 'object' && 'type' in block && typeof block.type === 'string' &&
    (block.type !== 'text' || ('text' in block && typeof block.text === 'string')))
}
export const textOf = (msg: Message) => msg.content.filter(b => b.type === 'text').map(b => b.text).join('')

export function updateText(msg: Message, text: string): Message {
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
