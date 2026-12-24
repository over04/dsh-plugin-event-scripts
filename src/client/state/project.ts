import type { EditorState } from '@codemirror/state'
import type { FileAction, FileItem, ScriptFile, Tree, Workspace } from '../../shared/protocol.js'

export interface Tab extends ScriptFile {
  state?: EditorState
  top: number
  left: number
  conflict?:ScriptFile | 'deleted'
  dirty: boolean
  saving: boolean
}
export const emptyFilter = {workspace:'', hook:'', event:'', dsh:'', session:'', level:'', query:''}
export type FilePrompt = Extract<FileAction,{kind:'delete'|'new'}>
export type Clip = FileItem & {kind:'move' | 'copy'}
export class Project {
  files: Tree = []
  active?: Tab
  tabs: Tab[] = []
  closed = new Set<string>()
  query = ''
  scroll = 0
  sequence = 0
  opening = 0
  loading = false
}

export function pref(key: string, value?: string) {
  try {
    if (value !== undefined) localStorage.setItem(`event-scripts:${key}`, value)
    return localStorage.getItem(`event-scripts:${key}`)
  } catch { return null }
}

/** Interface used by file and editor controllers, independent of views. */
export interface ProjectContext {
  readonly project?:Project
  readonly current:string
  readonly signal:AbortSignal
  readonly busy:boolean
  pane:'projects'|'files'|'editor'
  publish():void
  notify(text:string,success?:boolean):void
  fail(error:unknown):void
}
export interface FileContext extends ProjectContext {
  readonly catalog:Workspace[]
  choose(id:string):void
  replaceCatalog(items:Workspace[]):void
  projectFor(id:string):Project | undefined
}
