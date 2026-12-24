import {randomUUID} from 'node:crypto'
import {lstat,readFile,readdir,rename,rm,unlink,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {z} from 'zod'
import {workspace} from '../../shared/protocol.js'
import {bundle,type Bundle} from '../../shared/studio.js'
import type {WorkspaceDisk,Definition} from './disk.js'
import {revision} from './disk.js'
import {directory,readText,replace,resolveFile} from './files.js'
import {contracts} from './template.js'

declare const __HOOK_TYPES__:string
export const sdkRevision=revision(__HOOK_TYPES__)
const item=z.object({workspace,time:z.number(),version:z.uuid(),reason:z.string()})
const raw=(path:string)=>readFile(path,'utf8').then(s=>JSON.parse(s) as unknown)
const portable=(p:string)=>!p.startsWith('dist/')&&!p.startsWith('sdk/')&&!p.includes('/dist/')
const max=3*1024*1024
export class Archive {
  constructor(private disk:WorkspaceDisk,private warn:(e:unknown)=>void){}
  async pack(ws:Definition):Promise<Bundle>{
    const files:Bundle['files']=[];let bytes=0
    for(const f of await this.disk.tree(ws.id)){
      if(f.directory||!portable(f.path))continue
      const {text}=await this.disk.read(ws.id,f.path)
      if((bytes+=Buffer.byteLength(text))>max)throw Error('可导出源码超过 3 MiB')
      files.push({path:f.path,text})
    }
    return {format:'dsh-script/1',sdk:sdkRevision,workspace:{...ws,enabled:false},files}
  }
  private async history(id:string){return directory(join(await directory(join(this.disk.root,'history'),true),z.uuid().parse(id)),true)}
  async versions(id:string){
    const root=await this.history(id),items=[]
    for(const f of await readdir(root)){
      if(!/^[a-f0-9-]{36}\.json$/.test(f))continue
      try{const {version,time,reason}=item.parse(await raw(join(root,f)));items.push({version,time,reason})}catch(e){this.warn(e)}
    }
    return items.sort((a,b)=>b.time-a.time)
  }
  async snapshot(ws:Definition,reason:string){
    const version=randomUUID(),root=await this.history(ws.id)
    const data=await this.pack(ws)
    await replace(join(root,version+'.json'),JSON.stringify({...data,version,time:Date.now(),reason}))
    for(const old of (await this.versions(ws.id)).slice(20))await unlink(join(root,old.version+'.json')).catch(this.warn)
    return data
  }
  async version(id:string,version:string){return bundle.strip().parse(await raw(join(await this.history(id),z.uuid().parse(version)+'.json')))}
  async unpack(data:Bundle,name:string,items:Definition[],reuse?:string){
    const id=reuse??randomUUID()
    const ws:Definition={...data.workspace,id,name,enabled:false,hooks:data.workspace.hooks.map(h=>({...h,id:reuse?h.id:randomUUID(),error:undefined}))}
    const entries=new Set<string>(),commands=new Set(items.filter(w=>w.id!==id).flatMap(w=>w.hooks.map(h=>h.commandName)))
    for(const h of ws.hooks){
      if(entries.has(h.entry))throw Error('重复入口：'+h.entry)
      entries.add(h.entry)
      if(h.commandName){
        if(commands.has(h.commandName)){
          if(reuse)throw Error('命令名称冲突：'+h.commandName)
          h.commandName=h.commandName.slice(0,38)+'-'+h.id.slice(0,8)
        }
        commands.add(h.commandName)
      }
    }
    if(!reuse)await this.disk.init(id)
    const dir=await this.disk.base(id)
    try {
      const seen=new Set<string>()
      for(const f of data.files){
        if(!portable(f.path)||seen.has(f.path)||Buffer.byteLength(f.text)>1048576)throw Error('无效或重复的文件：'+f.path)
        seen.add(f.path)
        const file=await resolveFile(dir,f.path,true)
        const existing=await lstat(file).catch((e:NodeJS.ErrnoException)=>{if(e.code!=='ENOENT')throw e})
        if(existing)await resolveFile(dir,f.path)
        if(reuse)await replace(file,f.text)
        else if(f.path==='package.json'){
          // Never carry executable install hooks across imports.
          const deps=z.object({dependencies:z.record(z.string(),z.string()).optional(),devDependencies:z.record(z.string(),z.string()).optional()}).parse(JSON.parse(f.text))
          const current=JSON.parse(await readText(file))
          await replace(file,JSON.stringify({...current,...deps},null,2)+'\n')
        }else if(f.path==='tsconfig.json')await replace(file,f.text)
        else await writeFile(file,f.text,{flag:'wx',mode:0o600})
      }
      if(reuse){
        for(const f of await this.disk.tree(id))if(!f.directory&&portable(f.path)&&!seen.has(f.path))await unlink(await resolveFile(dir,f.path))
      }
      for(const h of ws.hooks)await resolveFile(dir,h.entry)
      await replace(join(await directory(join(dir,'sdk')),'bindings.d.ts'),contracts(ws.hooks))
      return ws
    }catch(e){if(!reuse)await rm(dir,{recursive:true,force:true});throw e}
  }
  private async bin(){return directory(join(this.disk.root,'trash'),true)}
  async list(){
    const root=await this.bin(),items=[]
    for(const d of await readdir(root,{withFileTypes:true})){
      if(!d.isDirectory()||!z.uuid().safeParse(d.name).success)continue
      try{const meta=item.parse(await raw(join(root,d.name,'item.json')));if(meta.workspace.id===d.name)items.push(meta)}catch(e){this.warn(e)}
    }
    return items.sort((a,b)=>b.time-a.time)
  }
  async days(days?:number){
    const path=join(await this.bin(),'retention.json')
    if(days!==undefined)await replace(path,String(days))
    try{return z.int().min(0).max(3650).parse(await raw(path))}catch{return 0}
  }
  async trash(ws:Definition,commit:()=>Promise<void>){
    const dir=await directory(join(await this.bin(),ws.id),true)
    const origin=await this.disk.base(ws.id),dest=join(dir,'project')
    const meta={workspace:{...ws,enabled:false},time:Date.now(),version:randomUUID(),reason:'移入回收站'}
    await writeFile(join(dir,'item.json'),JSON.stringify(meta),{flag:'wx',mode:0o600})
    try{
      await rename(origin,dest)
      try{await commit()}catch(e){await rename(dest,origin);throw e}
    }catch(error){await unlink(join(dir,'item.json')).catch(this.warn);throw error}
    await unlink(await this.disk.artifact(ws.id)).catch(e=>{if(e.code!=='ENOENT')this.warn(e)})
  }
  async recover(id:string,name:string,items:Definition[],commit:(w:Definition)=>Promise<void>){
    const ws=(await this.list()).find(x=>x.workspace.id===id)?.workspace
    if(!ws||items.some(w=>w.id===id))throw Error('无法恢复此工作区')
    const used=new Set(items.flatMap(w=>w.hooks.map(h=>h.commandName)))
    for(const h of ws.hooks)if(h.commandName&&used.has(h.commandName))h.commandName=h.commandName.slice(0,38)+'-'+h.id.slice(0,8)
    const dir=await directory(join(await this.bin(),id))
    const origin=await directory(join(dir,'project')),dest=this.disk.location(id)
    if(await lstat(dest).catch((e:NodeJS.ErrnoException)=>{if(e.code!=='ENOENT')throw e}))throw Error('目标目录已存在')
    await rename(origin,dest)
    try{await commit({...ws,name,enabled:false})}catch(e){await rename(dest,origin);throw e}
    await rm(dir,{recursive:true,force:true}).catch(this.warn)
  }
  async purge(id:string){
    if(!(await this.list()).some(x=>x.workspace.id===id))throw Error('回收站项目不存在')
    await rm(await directory(join(await this.bin(),id)),{recursive:true,force:true})
    await rm(await this.history(id),{recursive:true,force:true})
  }
}
