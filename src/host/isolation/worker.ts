import { Worker } from 'node:worker_threads'
import type { Hook } from '../../shared/protocol.js'

/** One compilation per activation. No application code or npm scripts run here. */
export function compileProject(root:string,hooks:Hook[],signal:AbortSignal,overlay?:import('../../shared/studio.js').Assist):Promise<unknown> {
  return new Promise((resolve,reject)=>{
    signal.throwIfAborted()
    const worker=new Worker(new URL('./compiler.js',import.meta.url),{workerData:{root,hooks,overlay},execArgv:[]})
    const timeout=setTimeout(()=>finish(Error('项目编译超过 60 秒')),60000)
    const abort=()=>finish(signal.reason)
    let settled=false
    function finish(error:unknown,value?:unknown) {
      if (settled) return
      settled=true
      clearTimeout(timeout)
      signal.removeEventListener('abort',abort)
      void worker.terminate()
      if (error) reject(error); else resolve(value)
    }
    signal.addEventListener('abort',abort,{once:true})
    worker.once('message',value=>finish(null,value))
    worker.once('error',finish)
    worker.once('exit',code=>finish(Error(`编译进程提前退出 (${code})`)))
  })
}
