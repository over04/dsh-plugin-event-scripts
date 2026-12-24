import type { Attachment, EventName, HookSummary, Mode, ModelRef, Provider, Usage } from './hooks.js'

export type WireModel = Omit<Provider['models'][number], 'estimate_tokens'>
export type WireProvider = Pick<Provider,'id'|'name'> & {models:WireModel[]}
export interface WorkspaceData { id:string; name:string; root:string; enabled:boolean; hooks:HookSummary[] }
export interface History {
  usage:Usage; limit:number | null
  turns:{number:number; usage:Usage; steps:{number:number; usage:Usage; model:ModelRef | null; attempts:{id:string; usage:Usage | null}[]}[]}[]
  messages:{id:string; role:'user'|'assistant'|'tool'; seq:number; text:string}[]
}
export interface ProjectData {id:string; name:string; path:string; members:string[]}
export interface Snapshot {
  settings?:Record<string,string|number|boolean>
  cwd?:string; project?:ProjectData; commands:{name:string;description:string;accepts_attachments:boolean}[]
  id:string; root_id:string; deadline_ms:number; hook:HookSummary; workspace:WorkspaceData; target?:WorkspaceData
  providers:WireProvider[]; model:ModelRef | null; history:History
  parts:(string | Attachment)[]; canSend:boolean; writable:boolean; type:EventName
}
export interface MediaInput {type:'image'|'file'; name:string; mediaType?:string; data:string}
export interface Intent {
  mode:Mode; original_policy:'first'|'each'|'manual'; dispatch_policy:'enqueue'|'after_success'
  messages:(string | number | MediaInput)[][]
}
export interface SandboxInput {snapshot:Snapshot; event:Record<string,unknown>}
