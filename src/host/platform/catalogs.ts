import type { Agent, CommandService, Services } from './types.js'
import { record, str } from './records.js'
import type {ProjectData,Snapshot} from '../../shared/wire.js'

export function commandCatalog(agent?:Agent,commands?:CommandService):Snapshot['commands'] {
  if (!agent||!commands) return []
  return commands.list(agent).flatMap(raw=>{
    const d=record(raw)
    return typeof d.name==='string'?[{name:d.name,description:str(d.description),accepts_attachments:record(d.input).attachments===true}]:[]
  })
}

export function projects(registry:Services['workspaceRegistry']):ProjectData[] {
  return (registry?.list()??[]).flatMap(raw=>{
    const {id,title,path,sessionIds,defaultEnvironmentId}=record(raw)
    if (typeof id!=='string'||!Array.isArray(sessionIds)) return []
    const root=typeof defaultEnvironmentId==='string'
      ? registry?.environments?.mainDirectory(defaultEnvironmentId) : path
    return [{id,name:str(title),path:str(root),members:sessionIds.filter((v):v is string=>typeof v==='string')}]
  })
}
