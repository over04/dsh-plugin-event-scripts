import type { ModelRef } from '../../shared/hooks.js'
import type { WireProvider } from '../../shared/wire.js'
import type { Services } from './types.js'
import { record, str } from './records.js'

export function selection(value:unknown):ModelRef|null {
  const {provider,model}=record(value)
  return typeof provider==='string'&&typeof model==='string'?{provider_id:provider,model_id:model}:null
}
export async function catalog(llm:Services['llm'], lifetime:AbortSignal):Promise<WireProvider[]> {
  if (!llm) return []
  const routes=new Map<string,string>()
  for (const item of llm.listProviders()) {
    const {id,name}=record(item)
    if (typeof id==='string' && id) routes.set(id,str(name)||id)
  }
  const providers:WireProvider[]=await Promise.all([...routes].map(async ([id,name])=>{
    const seen=new Set<string>()
    const entries=await llm.listModels(id).catch(()=>[])
    const models=entries.flatMap(raw=>{
      const m=record(raw)
      if (m.provider!==id||typeof m.id!=='string'||seen.has(m.id)) return []
      seen.add(m.id)
      return [{provider_id:id,model_id:m.id,name:str(m.name)||m.id,context_limit:null,
        modalities:Array.isArray(m.inputModalities)?m.inputModalities.filter((v):v is string=>typeof v==='string'):null}]
    })
    return {id,name,models}
  }))
  await enrich(llm,providers,AbortSignal.any([lifetime,AbortSignal.timeout(2000)]))
  return providers
}

/** Catalog entries carry labels. Capacity comes from the exact provider/model route. */
async function enrich(llm:NonNullable<Services['llm']>, providers:WireProvider[], signal:AbortSignal) {
  if (!llm.resolveModelInfo) return
  const tasks=providers.flatMap(({models})=>models.map((_,index)=>({models,index})))
  const work=tasks.values()
  async function worker() {
    for (const {models,index} of work) {
      if (signal.aborted) break
      const model=models[index]
      const {provider_id:provider,model_id:id}=model
      try {
        const exact=record(await llm.resolveModelInfo!(provider,id,signal))
        if (signal.aborted || exact.provider!==provider || exact.id!==id) continue
        const limit=record(exact.context).contextWindow
        if (typeof limit==='number' && Number.isSafeInteger(limit) && limit>0) {
          models[index]={...model,context_limit:limit}
        }
      } catch { /* An unavailable route still has a usable catalog entry. */ }
    }
  }
  if (!tasks.length || signal.aborted) return
  // Providers share a concurrency limit. Ignore late results from adapters that do not cancel.
  let cancel!:()=>void
  const stopped=new Promise<void>(resolve=>{cancel=resolve})
  signal.addEventListener('abort',cancel,{once:true})
  try {
    const done=Promise.all(Array.from({length:Math.min(4,tasks.length)},worker))
    await Promise.race([done,stopped])
  } finally {signal.removeEventListener('abort',cancel)}
}
