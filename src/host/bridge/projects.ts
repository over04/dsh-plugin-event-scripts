import type { AgentEvents, Services } from '../platform/types.js'
import { record } from '../platform/records.js'
import { projects } from '../platform/catalogs.js'
import type {Runtime} from '../runtime/dispatch.js'

export function observeProjects(ctx:AgentEvents,runtime:Runtime,registry:NonNullable<Services['workspaceRegistry']>) {
  let known=new Map(projects(registry).map(p=>[p.id,p]))
  return ctx.on('domain/changed',change=>{
    if (record(change).domain!=='workspace') return
    const next=new Map(projects(registry).map(p=>[p.id,p]))
    const timestamp=Date.now()
    for (const [projectId,project] of next) {
      const old=known.get(projectId)
      if (!old) runtime.observe({type:'project.opened',projectId,timestamp,name:project.name},{project})
      else if (old.name!==project.name) runtime.observe({type:'project.renamed',projectId,timestamp,name:project.name},{project})
      const before=new Set(old?.members),after=new Set(project.members)
      for (const sessionId of after) if (!before.has(sessionId)) runtime.observe({type:'project.sessionAdded',timestamp,projectId,sessionId},{project})
      for (const sessionId of before) if (!after.has(sessionId)) runtime.observe({type:'project.sessionRemoved',timestamp,projectId,sessionId},{project})
    }
    for (const [projectId,project] of known) if (!next.has(projectId)) runtime.observe({type:'project.closed',projectId,timestamp},{project})
    known=next
  })
}
