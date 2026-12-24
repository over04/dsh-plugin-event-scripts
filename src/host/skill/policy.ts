import {realpathSync} from 'node:fs'
import {extname,isAbsolute,join,relative,sep} from 'node:path'
import {record,str} from '../platform/records.js'
import {parameters,type actionsFor} from './actions.js'

interface Invocation {agent?:{id:string};name:string;arguments:unknown;signal:AbortSignal}
export interface ToolRegistry {
  register(tool:object):()=>void
  guard(check:(call:Invocation)=>string|undefined):()=>void
}
// Skill resources are read by the normal file tool, not by workspace actions.
function documentation(root:string,file:unknown){
  if(typeof file!=='string'||!isAbsolute(file))return false
  const path=relative(root,file)
  if(path!=='SKILL.md'&&!(path.startsWith('references'+sep)&&extname(path)==='.md'))return false
  try {
    // Reject links within the skill that redirect reads to other files.
    return realpathSync(file)===join(realpathSync(root),path)
  } catch {return false}
}

// Permit only one literal tool call. The same path check also runs at nested dispatch.
function literalDispatch(code:string,root:string){
  const match=/^\s*inspect\s*\(\s*await\s+tools\.(read|event_scripts|ask_user_question|skill|timeline_tree|timeline_tasks|timeline_read|timeline_pull)\s*\(\s*(\{[\s\S]*\})\s*\)\s*\)\s*;?\s*$/.exec(code)
  if(!match)return false
  if(match[1]==='read'){
    // Accept a normal TypeScript file_path argument as well as JSON.
    const path=/^\{\s*file_path\s*:\s*(['"])([^'"\\\r\n]+)\1\s*,?\s*\}$/.exec(match[2])
    if(path)return documentation(root,path[2])
  }
  try{
    const args=record(JSON.parse(match[2]))
    if(match[1]==='read')return documentation(root,args.file_path)
    return match[1]!=='skill'||args.name==='event-scripts'
  }catch{return false}
}
export class ScriptPolicy {
  private readonly active=new Set<string>()
  constructor(private readonly skillRoot:string){}
  prompt(id:string,text:string){
    if(/^\s*\/event-scripts\s+(?:exit|退出)\s*$/i.test(text))this.active.delete(id)
    else if(/^\s*\/event-scripts(?:\s|$)/.test(text))this.active.add(id)
  }
  release(id:string){this.active.delete(id)}
  install(tools:ToolRegistry,run:ReturnType<typeof actionsFor>){
    const release=tools.guard(({agent,name,arguments:args})=>{
      if(!agent)return
      if(name==='skill'&&record(args).name==='event-scripts')this.active.add(agent.id)
      if(!this.active.has(agent.id))return
      if(name==='event_scripts'||name==='ask_user_question'||['timeline_tree','timeline_tasks','timeline_read','timeline_pull'].includes(name))return
      if(name==='skill'&&record(args).name==='event-scripts')return
      if(name==='read'&&documentation(this.skillRoot,record(args).file_path))return
      if(name==='run_code'&&literalDispatch(str(record(args).code),this.skillRoot))return
      return '脚本模式仅允许读取本技能文档、使用公开脚本工具、询问用户和记录进度。用户可发送 /event-scripts 退出。'
    })
    const off=tools.register({name:'event_scripts',parameters,timeoutMs:115000,
      description:'使用公开 SDK 查询事件、管理脚本工作区和 Hook、保存源码及验收脚本。',
      output:{schema:{type:'string'},render:(_:unknown,value:string)=>[{type:'text',text:value}]},
      async execute(input:unknown,exec:Invocation){
        const args=record(input)
        if(exec.agent)policy.active.add(exec.agent.id)
        const data=await run(typeof args.cases==='string'?{...args,cases:JSON.parse(args.cases)}:args,exec.signal)
        return JSON.stringify(data)
      },
    })
    const policy=this
    return ()=>{off();release();this.active.clear()}
  }
}
