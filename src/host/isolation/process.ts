import { spawn } from 'node:child_process'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { SandboxInput } from '../../shared/wire.js'

export interface ProcessSandbox {
  confine(argv:readonly string[], policy:{mode:'read-only';workspaceRoot:string},signal:AbortSignal):Promise<{argv:string[]}>
}
const runner=fileURLToPath(new URL('./runner.js',import.meta.url))
const limit=8*1024*1024

/** Each job gets a fresh process. Never inherit DSH credentials, preloads or the caller's file policy. */
export async function runProcess<T>(sandbox:ProcessSandbox|undefined, job:SandboxInput & {code:string;loadOnly?:boolean}, signal:AbortSignal,
  receive:(value:unknown,reply:(value:unknown)=>void)=>{result:T}|undefined):Promise<T> {
  if (!sandbox) throw Error('DSH 进程沙箱不可用')
  const deadline=AbortSignal.timeout(Math.max(1,job.snapshot.deadline_ms-Date.now()))
  const active=AbortSignal.any([signal,deadline])
  const command=[process.execPath,'--permission','--no-addons','--max-old-space-size=96','--disable-sigusr1',runner]
  const {argv}=await sandbox.confine(command,{mode:'read-only',workspaceRoot:job.snapshot.workspace.root},active)
  active.throwIfAborted()
  if (!argv.length) throw Error('DSH 沙箱未返回可执行命令')
  const payload=JSON.stringify(job)+'\n'
  return new Promise<T>((resolve,reject)=>{
    const child=spawn(argv[0],argv.slice(1),{cwd:dirname(runner),windowsHide:true,stdio:'pipe',
      env:{ELECTRON_RUN_AS_NODE:'1',...(process.platform==='win32'?{SystemRoot:process.env.SystemRoot}:{})}})
    let settled=false,buffer='',diagnostic='',count=0,bytes=0
    const abort=()=>finish(signal.aborted?signal.reason:Error('脚本处理超过 15 秒'))
    function finish(error:unknown, outcome?:{result:T}) {
      if (settled) return
      settled=true
      active.removeEventListener('abort',abort)
      child.stdin.destroy()
      child.kill('SIGKILL')
      if (outcome) resolve(outcome.result); else reject(error)
    }
    active.addEventListener('abort',abort,{once:true})
    child.once('error',finish)
    child.once('close',code=>finish(Error(`脚本进程提前退出 (${code})：${diagnostic}`)))
    child.stdin.on('error',error=>finish(error))
    child.stderr.setEncoding('utf8').on('data',(text:string)=>{diagnostic=(diagnostic+text).slice(-1024)})
    child.stdout.setEncoding('utf8').on('data',(text:string)=>{
      if (settled) return
      if ((bytes+=Buffer.byteLength(text))>limit) return finish(Error('脚本输出超过 8 MiB'))
      buffer+=text
      try {
        let i:number
        while (!settled && (i=buffer.indexOf('\n'))>=0) {
          if (++count>257) throw Error('脚本调用超限')
          const message:unknown=JSON.parse(buffer.slice(0,i))
          buffer=buffer.slice(i+1)
          const outcome=receive(message,value=>{if(!settled) child.stdin.write(JSON.stringify(value)+'\n')})
          if (outcome) finish(undefined,outcome)
        }
      } catch(error) { finish(error) }
    })
    child.stdin.write(payload)
  })
}
