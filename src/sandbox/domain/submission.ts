import type { Mode, Part } from '../../shared/hooks.js'
import type { Intent } from '../../shared/wire.js'
import type { Media } from './media.js'
import { Content } from './content.js'
import { byteLength, freeze } from './values.js'

export function submissionFor(session:object, content:Content, canSend:boolean, media:Media) {
  const originals=content.get_attachments()
  const messages:Intent['messages']=[]
  const plan:Intent={mode:'queue',original_policy:'first',dispatch_policy:'enqueue',messages}
  let bytes=0
  const unlocked=()=>{ if (messages.length) throw Error('OPTIONS_LOCKED') }
  const missing=()=>originals.some((_,i)=>!messages.some(parts=>parts.includes(i)))
  const submission=freeze({
    session,content,
    get intents(){return freeze(messages.map((_,index)=>freeze({index,kind:'message'})))},
    get mode(){return plan.mode}, set mode(value:Mode){unlocked(); plan.mode=value},
    get original_policy(){return plan.original_policy}, set original_policy(value:Intent['original_policy']){unlocked(); plan.original_policy=value},
    get dispatch_policy(){return plan.dispatch_policy}, set dispatch_policy(value:Intent['dispatch_policy']){unlocked(); plan.dispatch_policy=value},
    send(body:Content | Part) {
      if (!canSend) throw Error('DELIVERY_UNAVAILABLE')
      if (messages.length>=8 || (plan.mode==='steer' && (messages.length || plan.dispatch_policy!=='enqueue'))) throw Error('INVALID_DELIVERY')
      const parts=(body instanceof Content?body.parts:[body]).map(p=>{
        if (typeof p==='string') return p
        if (p.kind==='quote'||p.kind==='reference') return p.text
        const encoded=media.lookup(p)
        if (encoded) return encoded
        const index=originals.indexOf(p)
        if (index<0) throw Error('UNBOUND_ATTACHMENT')
        return index
      })
      if (!parts.some(p=>typeof p!=='string'||p.trim())) throw Error('EMPTY_INPUT')
      const size=byteLength(parts.filter(p=>typeof p==='string').join(''))
      if (bytes+size>65536) throw Error('DELIVERY_TOO_LARGE')
      bytes+=size
      return freeze({kind:'message',index:messages.push(parts)-1})
    },
    discard(){messages.length=0;bytes=0},
    async preview(){return {message_count:messages.length,bytes,errors:plan.original_policy==='manual'&&missing()?['UNASSIGNED_PART']:[]}},
  })
  return {submission,plan}
}
