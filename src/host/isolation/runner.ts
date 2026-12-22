import { parentPort, workerData } from 'node:worker_threads'
import { stripTypeScriptTypes } from 'node:module'
import { lstatSync, readFileSync } from 'node:fs'
import { join, posix } from 'node:path'
import type { QuickJSDeferredPromise } from 'quickjs-emscripten'
import { validPart } from '../../shared/path.js'
import type { SandboxInput } from '../../shared/wire.js'

declare const __REALM__:string
const port=parentPort!
const api='dsh-event-scripts'
interface Job extends SandboxInput {entry:string}

// Only relative source modules inside this workspace cross the module boundary.
function moduleName(base:string, name:string) {
  if (name===api) return api
  if (!/^\.\.?\//.test(name)) throw Error('脚本仅可导入工作区内的相对模块：'+name)
  const path=posix.join(posix.dirname(base),name)
  if (!/\.m?ts$/.test(path)||path.endsWith('.d.ts')||!path.split('/').every(validPart)) throw Error('模块路径无效：'+name)
  return path
}
function loadModule(root:string, path:string) {
  if (path===api) return 'export const Content = globalThis.Content'
  let dir=root
  for (const part of path.split('/').slice(0,-1)) {
    dir=join(dir,part)
    if (!lstatSync(dir).isDirectory()) throw Error('模块目录无效')
  }
  const file=join(root,path)
  const info=lstatSync(file)
  if (!info.isFile() || info.nlink!==1 || info.size>1048576) throw Error('仅允许 1 MiB 以内的常规脚本')
  return stripTypeScriptTypes(readFileSync(file,'utf8'))
}

async function run({snapshot,event,entry}:Job) {
  const {getQuickJS}=await import('quickjs-emscripten')
  const engine=await getQuickJS()
  const vm=engine.newContext()
  vm.runtime.setMemoryLimit(64*1024*1024)
  vm.runtime.setMaxStackSize(512*1024)
  vm.runtime.setInterruptHandler(()=>Date.now()>snapshot.deadline_ms)
  vm.runtime.setModuleLoader(name=>loadModule(snapshot.workspace.root,name),moduleName)
  const pending=new Map<number,QuickJSDeferredPromise>()
  let count=0
  const post=vm.newFunction('post', arg=>{
    if (++count>256) throw Error('脚本调用次数超限')
    const text=vm.getString(arg)
    if (text.length>32000) throw Error('日志过长')
    port.postMessage(JSON.parse(text))
  })
  const request=vm.newFunction('request', arg=>{
    const body=vm.getString(arg)
    if (++count>256 || body.length>131072 || pending.size>=16) throw Error('脚本调用超限')
    const task=vm.newPromise()
    pending.set(count,task)
    port.postMessage({kind:'rpc',seq:count,body})
    return task.handle.dup()
  })
  vm.setProp(vm.global,'__post',post)
  vm.setProp(vm.global,'__request',request)
  post.dispose();request.dispose()
  const pump=()=>vm.unwrapResult(vm.runtime.executePendingJobs())
  port.on('message',({seq,body}:{seq:number;body:string})=>{
    const task=pending.get(seq)
    if (!task) return
    pending.delete(seq)
    const result=vm.newString(body)
    task.resolve(result);result.dispose();task.dispose()
    pump()
  })
  try {
    // Parse the snapshot as data; arbitrary event text never becomes JS code.
    const data=vm.newString(JSON.stringify({event,snapshot}))
    vm.setProp(vm.global,'__input',data);data.dispose()
    const program=['(() => {', __REALM__,
      'globalThis.Content = SDK.Content;',
      'const data=JSON.parse(__input), transport={post:__post,request:__request};',
      'delete globalThis.__input; delete globalThis.__request; delete globalThis.__post;',
      'return SDK.invoke(data,transport, () => import(' + JSON.stringify('./'+entry) + '))',
      '})()',
    ].join('\n')
    const promise=vm.unwrapResult(vm.evalCode(program,'bootstrap.js',{type:'global'}))
    try {
      const result=vm.resolvePromise(promise)
      pump()
      const value=vm.unwrapResult(await result)
      const body=vm.getString(value)
      value.dispose()
      if (body.length>8*1024*1024) throw Error('返回内容过大')
      port.postMessage(JSON.parse(body))
    } finally { promise.dispose() }
  } finally {
    port.removeAllListeners('message')
    for (const task of pending.values()) task.dispose()
    vm.dispose()
  }
}

if ('compile' in workerData) {
  const { compile } = await import('./compiler.js')
  port.postMessage(await compile(workerData.compile))
} else await run(workerData)
