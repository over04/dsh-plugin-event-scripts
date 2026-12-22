import { events, type LogRecord, type Workspace } from '../../shared/protocol.js'
import { React, type Source } from '../platform/native.js'
import type { Studio } from '../state/studio.js'

export const noSession = ':no-session'
export const unassigned = ':unassigned'
export interface Choice { label:string; hint?:string; keywords?:string; parent?:string }
export type Choices = Map<string,Choice>
export type Filters = Studio['filters']

function useList(source?:Source) {
  const subscribe = React.useCallback((fn:()=>void) => source?.subscribe(fn) ?? (() => {}),[source])
  return React.useSyncExternalStore(subscribe, () => source?.getSnapshot())
}

// Follow the same authoritative membership as DSH’s sidebar, never guess from a path prefix.
function directoryIndex(workspaces:unknown, sessions:unknown) {
  const dsh:Choices = new Map(), session:Choices = new Map(), owners = new Map<string,string>()
  if (workspaces && typeof workspaces === 'object' && 'items' in workspaces && Array.isArray(workspaces.items)) {
    for (const row of workspaces.items as unknown[]) {
      if (!row || typeof row !== 'object' || !('workspaceId' in row) || typeof row.workspaceId !== 'string' ||
          !('title' in row) || typeof row.title !== 'string' || !('sessionIds' in row) || !Array.isArray(row.sessionIds)) continue
      const label = row.title === 'default-workspace' ? '默认工作区' : row.title
      const hint = 'path' in row && typeof row.path === 'string' ? row.path : undefined
      dsh.set(row.workspaceId,{label,hint,keywords:row.title})
      for (const id of row.sessionIds) if (typeof id === 'string') owners.set(id,row.workspaceId)
    }
  }
  dsh.set(unassigned,{label:'未归属工作区'})
  session.set(noSession,{label:'无会话',hint:'启动或手动检查',parent:unassigned})
  if (sessions && typeof sessions === 'object' && 'byId' in sessions && sessions.byId && typeof sessions.byId === 'object') {
    for (const [id, row] of Object.entries(sessions.byId as Record<string,unknown>)) {
      if (row && typeof row === 'object' && 'displayTitle' in row && typeof row.displayTitle === 'string') {
        session.set(id,sessionChoice(id,row.displayTitle,owners.get(id) ?? unassigned,dsh))
      }
    }
  }
  return {dsh,session,owners}
}

function sessionChoice(id:string, title:string, parent:string, dsh:Choices):Choice {
  const label = title || id
  const shortId = id.replace(/^session-/, '').slice(0,8)
  const hint = [dsh.get(parent)?.label, label !== id && shortId].filter(Boolean).join(' · ')
  return {label,hint,parent}
}

// Catalog sizes can be much larger than the 500-row log buffer. Reindex only when the catalog changes.
function scriptIndex(catalog:Workspace[]) {
  const workspace:Choices = new Map(), hook:Choices = new Map()
  for (const ws of catalog) {
    workspace.set(ws.id,{label:ws.name,hint:ws.root})
    for (const h of ws.hooks) hook.set(h.id,{label:h.name,hint:`${ws.name} · ${h.entry}`,parent:ws.id})
  }
  return {workspace,hook}
}

export function useFilterIndex(studio:Studio,records:LogRecord[]) {
  const workspaces = useList(studio.directory?.workspaces)
  const sessions = useList(studio.directory?.sessions)
  const directory = React.useMemo(() => directoryIndex(workspaces,sessions),[workspaces,sessions])
  const scripts = React.useMemo(() => scriptIndex(studio.catalog),[studio.catalog])
  return React.useMemo(() => {
    // Keep entries removed since the log was written, without mutating the live catalogs.
    const {dsh,owners} = directory
    let {session} = directory, {workspace,hook} = scripts
    for (const r of records) {
      if (!workspace.has(r.workspaceId)) {
        if (workspace === scripts.workspace) workspace = new Map(workspace)
        workspace.set(r.workspaceId,{label:r.workspace})
      }
      if (!hook.has(r.hookId)) {
        if (hook === scripts.hook) hook = new Map(hook)
        hook.set(r.hookId,{label:r.hook,hint:`${r.workspace} · ${r.entry}`,parent:r.workspaceId})
      }
      if (r.sessionId && !session.has(r.sessionId)) {
        if (session === directory.session) session = new Map(session)
        session.set(r.sessionId,sessionChoice(r.sessionId,'',owners.get(r.sessionId) ?? unassigned,dsh))
      }
    }
    return {workspace,hook,dsh,session,event:eventChoices}
  },[directory,scripts,records])
}

const eventChoices:Choices = new Map(Object.entries(events).map(([id,e]) => [id,{label:e.label,hint:id}]))
