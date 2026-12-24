import type {Hook} from './protocol.js'
import {samples,type Sample} from './studio.js'
type Recipe={label:string;event:Hook['event'];body:string[];config?:string}
export const recipes:Record<string,Recipe>={
  cache:{label:'缓存命中率告警',event:'usage.requestRecorded',config:`export const config = {
  threshold: {type:'number',title:'最低缓存命中率',default:85,min:0,max:100,unit:'%'},
  drop: {type:'number',title:'下跌告警',default:5,min:0,max:100,unit:'个百分点'},
  notify: {type:'boolean',title:'弹窗提醒',default:true},
} as const`,body:[
    `const cache = event.usage.cache`,
    `if (cache.kind !== 'known') return`,
    `const opts = ctx.get_config()`,
    `const {session} = ctx.get_vars({namespace:'cache-'+ctx.get_run().hook.id,session:{lastRate:-1}})`,
    `const last = await session.lastRate.get()`,
    `await session.lastRate.set(cache.rate)`,
    `const below = cache.rate < Number(opts.threshold)/100`,
    `const dropped = last >= 0 && (last-cache.rate)*100 > Number(opts.drop)+1e-10`,
    `if (!below && !dropped) return`,
    `const text = '缓存命中率 '+(cache.rate*100).toFixed(2)+'% · '+event.kind+(below?' 低于阈值':'')+(dropped?' 下跌 '+((last-cache.rate)*100).toFixed(2)+' 个百分点':'')`,
    `ctx.get_run().log.warn(text)`,
    `if (opts.notify) ctx.get_client().notify(text,{level:'warning'})`,
  ]},
  tokens:{label:'Token 用量统计',event:'usage.turnSummed',body:[`ctx.get_run().log.info('本轮用量：'+(event.usage.total_tokens??'未上报'))`]},
  length:{label:'长会话提醒',event:'turn.started',body:[`if (event.turn % 20 === 0) ctx.get_client().notify('当前对话已到第 '+event.turn+' 轮')`]},
  draft:{label:'保留草稿',event:'input.beforeSubmit',body:[`if (event.text.startsWith('/draft ')) return null`,`return event`]},
  trim:{label:'清理输入空格',event:'input.beforeSubmit',body:[`event.text=event.text.trim()`,`return event`]},
  command:{label:'自定义斜杠命令',event:'command.invoked',body:[`ctx.get_client().notify(event.rawInput || '命令已执行')`,`return null`]},
  steps:{label:'两步审阅',event:'input.beforeSubmit',body:[`if(event.text!=='分步审阅'||event.attachmentCount)return event`,`const send=ctx.get_submission()`,`send.dispatch_policy='after_success'`,`send.send('列出需要审阅的文件')`,`send.send('逐项检查上述文件')`,`return null`]},
  counter:{label:'共享计数器',event:'turn.started',body:[`const vars=ctx.get_vars({namespace:'counter',workspace:{runs:0}})`,`ctx.get_run().log.info(String(await vars.workspace.runs.increment()))`]},
  failures:{label:'工具失败提醒',event:'tool.settled',body:[`if(event.isError)ctx.get_client().notify(event.name+' 执行失败',{level:'error'})`]},
}
export function recipe(name:string,event:Hook['event']){
  const spec=recipes[name]
  if(!Object.hasOwn(recipes,name)||spec.event!==event)throw Error('模板和事件不匹配')
  return ["import type { Handler } from 'dsh-event-scripts'",'',spec.config??'',`const handler: Handler<'${event}'> = async (event, ctx) => {`,...spec.body.map(s=>'  '+s),'}','','export default handler',''].join('\n')
}
export function examples(h:Hook,cache=false):Sample[]{
  if(cache)return samples.parse([95,90,95,89.96,85,84,null,92,84].map((rate,i)=>({hook:h.entry,event:{type:h.event,kind:'normal',usage:{cache:rate===null?{kind:'unknown',reason:'missing'}:{kind:'known',rate:rate/100,prompt_tokens:10000}}},expect:{notifications:[3,5,8].includes(i)?1:0}})))
  const base={type:h.event,sessionId:'demo',text:'测试',turn:1,step:1}
  if(h.event==='input.enter'||h.event==='input.beforeSubmit'||h.event==='prompt.beforeSend')return [{hook:h.entry,event:base,expect:{blocked:false,text:'测试'}}]
  return [{hook:h.entry,event:base,expect:{notifications:0}}]
}
