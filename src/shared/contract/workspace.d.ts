import type { Collection, StorageOwner } from './storage.js'
import type { EventName } from './events.js'

export interface Directory {
  readonly path:string
  list():Promise<readonly {path:string; directory:boolean}[]>
  get_file(path:string):Promise<SourceFile>
}
export interface SourceFile {
  readonly path:string; read_text():Promise<string>
}
export interface HookSummary {readonly id:string; readonly name:string; readonly entry:string; readonly event:EventName; readonly enabled:boolean}
export interface ScriptWorkspace {
  readonly id:string; readonly name:string; readonly enabled:boolean
  readonly root:Directory; readonly hooks:Collection<string,HookSummary>
}
export interface Hook extends HookSummary, StorageOwner { readonly workspace:ScriptWorkspace }
export interface HookRun {
  readonly id:string; readonly root_id:string; readonly deadline_ms:number; readonly hook:Hook
  readonly log:Readonly<Record<'info'|'warn'|'error',(text:string)=>void>>
}
export interface Client {
  notify(message:string, options?:{level?:'info'|'success'|'warning'|'error'; hold_ms?:number}):void
}
export interface ProjectSummary { readonly id:string; readonly name:string }
export interface Project extends ProjectSummary, StorageOwner {
  readonly root:{readonly path:string}
  readonly sessions:Collection<string,SessionSummary>
}
export interface SessionSummary {readonly id:string; readonly project_id:string}
