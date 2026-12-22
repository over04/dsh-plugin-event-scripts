import type { Collection } from '../../shared/hooks.js'

export const freeze = Object.freeze
export function readonly<T>(value:T):T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    freeze(value)
    for (const item of Object.values(value)) readonly(item)
  }
  return value
}
export function collection<K,T>(data:T[], key:(item:T)=>K):Collection<K,T> {
  // The parent objects exist before their children. Index only after assembly.
  let index:Map<K,T> | undefined
  return freeze({
    async get(k:K) {
      index ??= new Map(data.map(item=>[key(item),item]))
      return index.get(k) ?? null
    },
    async *query() { yield* data },
  })
}

export function byteLength(text:string) {
  let n=0
  for (const c of text) { const cp=c.codePointAt(0)!; n+=cp<128?1:cp<2048?2:cp<65536?3:4 }
  return n
}
