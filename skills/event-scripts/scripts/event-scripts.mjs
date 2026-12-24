import { randomUUID } from 'node:crypto'
import { parseArgs } from 'node:util'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { readFile, readdir, rename, unlink, writeFile } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'

const options = Object.fromEntries(['action','workspace','name','hook','hook-id','file','event','command','enabled','search','revision','cases','text','template','expected'].map(k=>[k,{type:'string'}]))
const help = [
  'node scripts/event-scripts.mjs --action <操作> [--workspace 名称]',
  '',
  '操作',
  '  list  info  status  events  describe  sdk',
  '  create  rename  duplicate  export  delete',
  '  add  bind  edit  unbind  tree  read  save',
  '  doctor  repair  check  compile  test  verify',
  '',
  '参数',
  '  --search 关键词         --event 事件名',
  '  --hook 名称             --hook-id 绑定标识',
  '  --file 相对路径         --text 文件内容',
  '  --revision 文件版本     --expected 工作区版本',
  '  --command 命令名        --enabled true|false',
  '  --name 新名称           --template 模板名',
  '  --cases JSON数组',
  '',
  '命令依赖运行中的宿主。删除和修复须经用户在工作台确认。',
  'verify 退出码为 0 表示通过，1 表示失败，2 表示未测试或断言覆盖不足。',
].join('\n')

async function send(input) {
  const parent=resolve(process.env.DSH_HOME?.trim()||join(homedir(),'.dsh'),'data/dsh-plugin-event-scripts/requests')
  const hosts=[]
  for(const item of await readdir(parent,{withFileTypes:true}).catch(()=>[])){
    if(!item.isDirectory()||!/^\d+-[a-f0-9-]{36}$/.test(item.name))continue
    try {
      process.kill(Number(item.name.split('-')[0]),0)
      const dir=join(parent,item.name)
      const {profile}=JSON.parse(await readFile(join(dir,'ready'),'utf8'))
      if(!process.env.DSH_PROFILE||profile===process.env.DSH_PROFILE)hosts.push(dir)
    } catch { /* 已卸载的实例 */ }
  }
  if(hosts.length!==1)throw Error(hosts.length?'存在多个宿主实例，须通过 DSH_PROFILE 指定配置。':'事件脚本宿主未就绪，更改未提交。')
  const path=join(hosts[0],randomUUID()+'.in'),until=Date.now()+120000
  await writeFile(path+'.tmp',JSON.stringify({input,until}),{flag:'wx',mode:0o600})
  await rename(path+'.tmp',path)
  try {
    while(Date.now()<until){
      const reply=await readFile(path+'.out','utf8').catch(e=>{if(e.code!=='ENOENT')throw e})
      if(reply){const {data,error}=JSON.parse(reply);if(error)throw Error(error);return data}
      await delay(60)
    }
    throw Error('宿主响应超时。再次提交前须通过 status 核对当前状态。')
  } finally {await Promise.all([path,path+'.out'].map(p=>unlink(p).catch(()=>{})))}
}
try {
  const {values,tokens}=parseArgs({options:{...options,help:{type:'boolean'}},tokens:true})
  if(values.help||!values.action)console.log(help)
  else {
    if(new Set(tokens.map(t=>t.name)).size!==tokens.length)throw Error('同一参数只能指定一次。')
    if(values.cases)values.cases=JSON.parse(values.cases)
    const data=await send(values)
    console.log(JSON.stringify(data,null,2))
    if(data.status==='failed')process.exitCode=1
    if(data.status==='untested')process.exitCode=2
  }
} catch(error){console.error(error.message);process.exitCode=1}
