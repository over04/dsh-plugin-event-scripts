import {randomUUID} from 'node:crypto'
import {z} from 'zod'
import {plugin} from '../../shared/protocol.js'
import type { Agent, Block, Message, AttachmentService } from '../platform/types.js'
import type { Attachment } from '../../shared/hooks.js'
import {record,str} from '../platform/records.js'

const encoded=z.object({name:z.string().min(1).max(180).regex(/^[^\/\\\x00-\x1f]+$/),data:z.string().min(4).max(1398104).regex(/^[A-Za-z0-9+/]+={0,2}$/)})
const media=z.discriminatedUnion('type',[
  encoded.extend({type:z.literal('file')}),
  encoded.extend({type:z.literal('image'),mediaType:z.enum(['image/png','image/jpeg','image/webp','image/gif'])}),
])
export const intent=z.strictObject({
  mode:z.enum(['queue','steer']), original_policy:z.enum(['first','each','manual']),
  dispatch_policy:z.enum(['enqueue','after_success']),
  messages:z.array(z.array(z.union([z.string().max(65536),z.int().nonnegative(),media])).min(1).max(128)).min(1).max(8),
})
export function attachments(blocks:readonly Block[]) {
  return blocks.filter(b=>b.type==='image'||b.type==='file')
}
export function part(b:Block):Attachment {
  const a=record(b.attachment)
  const name=str(a.name)||b.type, size=typeof a.bytes==='number'?a.bytes:0
  if (b.type==='image') return {kind:'image',name,size,media_type:str(a.mediaType),width:Number(a.width)||0,height:Number(a.height)||0}
  return {kind:'file',name,size}
}
export function canReplace(agent?:Agent,blocks:readonly Block[]=[]) {
  return !!agent && typeof agent.followup==='function' && blocks.every(b=>b.type==='text'||
    ((b.type==='image'||b.type==='file')&&!!str(record(b.attachment).attachmentId)&&!b.offloaded))
}
export async function materialize(plan:z.infer<typeof intent>,blocks:readonly Block[],root:string,service:AttachmentService|undefined,signal:AbortSignal):Promise<Message[]> {
  const originals=attachments(blocks)
  if (plan.mode==='steer'&&(plan.messages.length!==1||plan.dispatch_policy!=='enqueue')) throw Error('INVALID_STEER')
  let bytes=0,mediaBytes=0
  const missing=originals.filter((_,i)=>!plan.messages.some(parts=>parts.includes(i)))
  if (plan.original_policy==='manual'&&missing.length) throw Error('UNASSIGNED_PART')
  const pending=plan.messages.map((parts,index)=>{
    const content:(Block | z.infer<typeof media>)[]=parts.map(p=>{
      if (typeof p==='object') {
        const decoded=Buffer.from(p.data,'base64')
        if (decoded.length>1048576 || decoded.toString('base64')!==p.data || (mediaBytes+=decoded.length)>4194304) throw Error('MEDIA_TOO_LARGE_OR_INVALID')
        return p
      }
      if (typeof p==='string') {
        bytes+=Buffer.byteLength(p)
        if (bytes>65536) throw Error('DELIVERY_TOO_LARGE')
        return {type:'text',text:p}
      }
      if (!originals[p]||parts.indexOf(p)!==parts.lastIndexOf(p)) throw Error('INVALID_ATTACHMENT')
      return originals[p]
    })
    if (plan.original_policy==='each') content.push(...originals.filter((_,i)=>!parts.includes(i)))
    if (plan.original_policy==='first'&&!index) content.push(...missing)
    if (!content.some(b=>b.type!=='text'||b.text?.trim())) throw Error('EMPTY_INPUT')
    return {index,content}
  })
  const messages:Message[]=[]
  for (const {index,content} of pending) {
    let admitted:Block[]=[]
    if (!content.some(b=>'data' in b)) admitted=content
    else {
      if (!service) throw Error('ATTACHMENT_SERVICE_UNAVAILABLE')
      const parts=[]
      for (const b of content) {
        signal.throwIfAborted()
        if ('data' in b && b.type==='file') parts.push({type:'file',attachment:await service.admitEncodedFile({name:b.name,data:b.data})})
        else if (b.type==='image' && 'attachment' in b) parts.push({...b,encodedBytes:record(b.attachment).bytes})
        else parts.push(b)
      }
      admitted=await service.admitPromptContent(parts)
    }
    signal.throwIfAborted()
    messages.push(Object.freeze({id:randomUUID(),role:'user',source:Object.freeze({kind:plugin,rootId:root,index}),
      content:Object.freeze(admitted.map(b=>Object.freeze({...b})))}))
  }
  return messages
}
