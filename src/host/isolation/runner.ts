import { createInterface } from 'node:readline'
import { Console } from 'node:console'
import { Content, invoke } from '../../sandbox/sdk.js'
import type { SandboxInput } from '../../shared/wire.js'

// Only the host writes stdin. Replies use a bounded, newline-framed JSON channel.
const lines=createInterface({input:process.stdin,crlfDelay:Infinity})
const write=process.stdout.write.bind(process.stdout)
globalThis.console=new Console(process.stderr)
const pending=new Map<number,(text:string)=>void>()
let count=0
function send(body:string) {write(body+'\n')}
const transport={
  post(body:string) {
    if (++count>256 || body.length>32000) throw Error('脚本日志超限')
    send(body)
  },
  request(body:string) {
    if (++count>256 || body.length>131072 || pending.size>=16) throw Error('脚本调用超限')
    return new Promise<string>(resolve=>{
      pending.set(count,resolve)
      send(JSON.stringify({kind:'rpc',seq:count,body}))
    })
  },
}

async function run({code,event,snapshot,loadOnly}:SandboxInput & {code:string;loadOnly?:boolean}) {
  Object.defineProperty(globalThis,'__dshContent',{value:Content})
  const url='data:text/javascript;base64,'+Buffer.from(code).toString('base64')
  if(loadOnly){
    const entry=await import(url)
    if(typeof entry.default!=='function')throw Error('入口必须 default 导出函数')
    send(JSON.stringify({kind:'result'}));return
  }
  const result=await invoke({event,snapshot},transport,()=>import(url))
  send(result)
}

lines.once('line',first=>{
  lines.on('line',line=>{
    const {seq,body}=JSON.parse(line)
    pending.get(seq)?.(body)
    pending.delete(seq)
  })
  void run(JSON.parse(first)).catch(error=>{
    send(JSON.stringify({kind:'failure',text:String(error instanceof Error?error.message:error).slice(0,4096)}))
  })
})
lines.on('close',()=>process.exit(0))
