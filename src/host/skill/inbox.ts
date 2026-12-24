import {watch} from 'node:fs'
import {randomUUID} from 'node:crypto'
import {join} from 'node:path'
import {lstat,readFile,readdir,rm,unlink} from 'node:fs/promises'
import {z} from 'zod'
import {directory,replace} from '../workspace/files.js'
import {problem} from '../../shared/protocol.js'

// Private, per-mount mailbox. Only the active Store may commit a change. No network listener.
export async function inbox(root:string, signal:AbortSignal, run:(request:unknown)=>Promise<unknown>, warn:(error:unknown)=>void) {
  const parent=await directory(join(root,'requests'),true)
  const dir=await directory(join(parent,process.pid+'-'+randomUUID()),true)
  if(signal.aborted){await rm(dir,{recursive:true,force:true});return}
  const active=new Set<string>()
  async function receive(file:string){
    if(!/^[a-f0-9-]{36}\.in$/.test(file)||active.has(file)||signal.aborted)return
    active.add(file)
    const path=join(dir,file)
    try {
      const stat=await lstat(path).catch(()=>undefined)
      if(!stat)return
      let result:unknown
      try {
        if(!stat.isFile()||stat.nlink!==1||stat.size>4*1024*1024)throw Error('无效操作文件')
        const data=z.object({until:z.number(),input:z.unknown()}).parse(JSON.parse(await readFile(path,'utf8')))
        if(Date.now()>data.until||signal.aborted)return
        await unlink(path)
        result={data:await run(data.input)}
      } catch(error){result={error:problem(error)}}
      if(signal.aborted)return
      const out=path+'.out'
      await replace(out,JSON.stringify(result))
      setTimeout(()=>void unlink(out).catch(()=>{}),60000).unref()
    } finally {active.delete(file)}
  }
  const scan=async()=>{for(const name of await readdir(dir))await receive(name)}
  const watcher=watch(dir,{persistent:false},(_,name)=>void (name?receive(name):scan()).catch(e=>{if(!signal.aborted)warn(e)}))
  watcher.on('error',warn)
  signal.addEventListener('abort',()=>{watcher.close();void rm(dir,{recursive:true,force:true}).catch(warn)},{once:true})
  await replace(join(dir,'ready'),JSON.stringify({profile:process.env.DSH_PROFILE??''}))
  await scan()
}
