import {randomUUID} from 'node:crypto'
import type { ScriptEvent } from '../../shared/hooks.js'
import type { Workspace, Hook } from '../../shared/protocol.js'
import { commandCatalog, projects } from '../platform/catalogs.js'
import {canSubmit,workspaceEvent} from '../../shared/events.js'
import { selection } from '../platform/models.js'
import { historyOf } from '../platform/history.js'
import { canReplace, part } from '../delivery/materialize.js'
import type {Snapshot, WorkspaceData} from '../../shared/wire.js'
import type { Services, SessionLog, Agent, Block } from '../platform/types.js'

export interface Binding {
  agent?:Agent; locked?:unknown; session?:SessionLog; root?:string; blocks?:readonly Block[]; target?:Workspace
  stage?:(commit:()=>void)=>void
  hookId?:string; reject?:(message:string)=>void; project?:Snapshot['project']
}
const workspaceData=(ws:Workspace):WorkspaceData=>({id:ws.id,name:ws.name,root:ws.root,enabled:ws.enabled,
  hooks:ws.hooks.map(({id,name,entry,event,enabled})=>({id,name,entry,event,enabled}))})

/** Capture identities and history once, then expose only the data of each running binding. */
export class EventScope {
  readonly sid?:string
  readonly agent?:Agent
  readonly root:string
  readonly blocks:readonly Block[]
  private readonly facts:Pick<Snapshot,'history'|'model'|'project'|'commands'|'cwd'>

  constructor(services:Services,original:ScriptEvent,private source:Binding,seq?:number) {
    const sid='sessionId' in original?original.sessionId:undefined
    const agent=source.agent??(sid?services.agents?.get(sid):undefined)
    const session=source.session??agent?.session
    const project=source.project??(sid?projects(services.workspaceRegistry).find(p=>p.members.includes(sid)):undefined)
    const dirs=services.workingDirectory
    const cwd=session&&dirs&&!dirs.host(session)?dirs.get(session):undefined
    const commands=commandCatalog(agent,services.commands)
    const model=selection(agent?.model?.current())
    const root=source.root??randomUUID()
    const history=historyOf(session?.snapshotEvents?.(undefined,seq)??[],original,selection(source.locked)??model)
    this.sid=sid; this.agent=agent; this.root=root; this.blocks=source.blocks??[]
    this.facts={history,model,project,commands,cwd}
  }

  forHook(ws:Workspace,hook:Hook,current:ScriptEvent,providers:Snapshot['providers']):Snapshot {
    const {blocks,source,agent}=this
    const target=workspaceEvent(current.type) && 'workspaceId' in current && current.workspaceId===source.target?.id
      ? source.target : undefined
    const text='text' in current?current.text:''
    const parts=blocks.length ? blocks.flatMap<string|ReturnType<typeof part>>(b=>b.type==='text'?[b.text??'']:b.type==='image'||b.type==='file'?[part(b)]:[]) : [text]
    if (parts.filter(p=>typeof p==='string').join('')!==text) parts.splice(0,parts.length,text,...parts.filter(p=>typeof p!=='string'))
    return { ...this.facts, id:randomUUID(), root_id:this.root, deadline_ms:Date.now()+15000,
      workspace:workspaceData(ws), target:target && workspaceData(target),
      hook,providers,parts,type:current.type,canSend:!!source.stage && canReplace(agent,blocks),writable:canSubmit(current.type),
    }
  }
}
