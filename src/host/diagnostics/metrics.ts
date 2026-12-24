import type {Hook,Workspace} from '../../shared/protocol.js'
interface Row {time:number;ms:number;workspace:string;hook:string;id:string;event:string;root:string;run:string;result:string;build?:string}
interface Counter {calls:number;failures:number;total:number;recent:number[];last:Row}
export class Metrics {
  private rows:Row[]=[]
  private counters=new Map<string,Counter>()
  private failed=new Map<string,number>()
  dropped=0;maxWait=0
  record(ws:Workspace,h:Hook,root:string,run:string,start:number,result:string,build?:string){
    const last={time:Date.now(),ms:Date.now()-start,workspace:ws.name,hook:h.name,id:h.id,event:h.event,root,run,result,build}
    this.rows.push(last);if(this.rows.length>500)this.rows.shift()
    if(result.startsWith('跳过'))return 0
    const stats=this.counters.get(h.id)??{calls:0,failures:0,total:0,recent:[] as number[],last}
    stats.last=last;stats.calls++;stats.total+=last.ms;stats.recent.push(last.ms)
    if(stats.recent.length>100)stats.recent.shift()
    const failure=result==='异常'
    if(failure)stats.failures++
    this.counters.set(h.id,stats)
    const count=failure?(this.failed.get(h.id)??0)+1:0;this.failed.set(h.id,count)
    if(this.counters.size>2048){const id=this.counters.keys().next().value;if(id){this.counters.delete(id);this.failed.delete(id)}}
    return count
  }
  view(pending:number){
    const stats=[...this.counters.values()].map(({calls,failures,total,recent,last})=>({calls,failures,mean:Math.round(total/calls),last,
      p95:recent.slice().sort((a,b)=>a-b)[Math.ceil(recent.length*.95)-1]}))
    return {pending,dropped:this.dropped,maxWait:this.maxWait,stats,trace:this.rows.slice().reverse()}
  }
}

// FIFO per session. Global workspace events form a barrier for preceding changes.
export class Observers {
  private tails=new Map<string,Promise<void>>()
  private waiters:(()=>void)[]=[]
  private busy=0
  pending=0
  constructor(private stats:Metrics,private warn:(message:string)=>void){}
  submit(key:string,type:string,run:()=>Promise<unknown>){
    const important=type.startsWith('usage.')||type.startsWith('compaction.')||type.startsWith('turn.')
    if(this.pending>=(important?128:104)){
      this.stats.dropped++;if(this.stats.dropped%50===1)this.warn('事件脚本观察队列已满：'+type);return
    }
    const start=Date.now();this.pending++
    const before=key?this.tails.get(key):Promise.all(this.tails.values())
    const task=Promise.resolve(before).then(async()=>{
      if(this.busy>=4)await new Promise<void>(resolve=>this.waiters.push(resolve));else this.busy++
      this.stats.maxWait=Math.max(this.stats.maxWait,Date.now()-start)
      try{await run()}catch(e){this.warn(String(e))}finally{const next=this.waiters.shift();if(next)next();else this.busy--}
    }).finally(()=>{this.pending--;if(this.tails.get(key)===task)this.tails.delete(key)})
    this.tails.set(key,task)
  }
}
