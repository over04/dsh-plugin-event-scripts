import {z} from 'zod'
import type {RequestData} from '../../shared/studio.js'
import {problem} from '../../shared/protocol.js'
import {call} from '../platform/host.js'
import {React} from '../platform/native.js'
import type {Studio} from '../state/studio.js'

export const tabs=['检查','试运行','配置','管理','历史','回收站','变量','运行统计','执行链','日志设置'] as const
export type ToolTab=typeof tabs[number]
export type Props={studio:Studio;tab:ToolTab;close:()=>void;id:string}
export function manage<T>(data:RequestData,schema:z.ZodType<T>,signal?:AbortSignal){return call({op:'manage',data},schema,signal)}
export function download(name:string,value:unknown){
  const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}))
  const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
export function useTask(){
  const [error,fail]=React.useState(''),[busy,set]=React.useState(false)
  const active=React.useRef<AbortController|undefined>(undefined)
  React.useEffect(()=>()=>active.current?.abort(),[])
  const run=(job:(signal:AbortSignal)=>Promise<void>)=>{
    if(active.current&&!active.current.signal.aborted)return
    const control=new AbortController();active.current=control;set(true);fail('')
    void job(control.signal).catch(e=>{if(!control.signal.aborted)fail(problem(e))}).finally(()=>{if(active.current===control){set(false);active.current=undefined}})
  }
  return {run,error,busy}
}
export const status=z.object({source:z.string(),sdk:z.string(),verified:z.string().optional(),active:z.string().optional()})
export const stamp=(time:number)=>new Date(time).toLocaleString()
