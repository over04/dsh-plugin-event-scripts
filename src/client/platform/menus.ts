import type { FileItem as Item } from '../../shared/protocol.js'

export interface Scope {
  effect(install: () => () => void, label: string): void
}

export interface Action {
  id: string; label: string; icon?: { key: string; src?: string }; separatorBefore?: boolean
  disabled?: boolean; danger?:boolean
  run?: () => void | Promise<void>; children?: Action[]; failureLabel?: string
}

interface FileActions {
  canSaveAs: boolean
  save(source: {url:string; name:string; read(signal: AbortSignal): Promise<Blob>}, mode:'download'|'saveAs'): Promise<{status:'requested'} | {status:'cancelled'} | {status:'saved'; path:string}>
}
export interface SessionScope extends Scope {
  uiSession: {adapter:{current:{getSnapshot():{key?: string}}}}
  layout: {selectPanel(id:null):void}
  sessions: {binding(id:string):unknown}
}
export interface MenuScope extends Scope {
  contextMenus: {
    notify(text:string, success?:boolean, action?:Pick<Action,'label'|'failureLabel'|'run'>): void
    resolve(target:{kind:'file'; value:{sessionId:string; path:string}}): {
      source:{ getSnapshot():readonly Action[] }; ready:Promise<void>; select(id:string):void; dispose():void
    }
    register(options:{ id:string; target:string; order:number; resolve(item:Item, signal:AbortSignal): Action[] | Promise<Action[]> }): () => void
  }
  inject(keys:['fileActions'], ready:(scope:Scope & {fileActions: FileActions}) => void): void
  inject(keys:['uiSession','sessions','layout'], ready:(scope:SessionScope) => void): void
}
