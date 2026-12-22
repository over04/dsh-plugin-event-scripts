import type { SandboxInput } from '../../shared/wire.js'
import { byteLength, freeze, readonly } from './values.js'

export function settingsOf(providers:SandboxInput['snapshot']['providers']) {
  const entries = providers.map(p=>({...p, models:p.models.map(model=>({...model,
    estimate_tokens(text:string) { return Math.ceil(byteLength(text)/4) },
  }))}))
  const get_provider = (id:string) => entries.find(p=>p.id===id) ?? null
  return readonly({providers:entries,get_provider,
    get_models:()=>freeze(entries.flatMap(p=>p.models)),
    get_model:({provider_id,model_id}:{provider_id:string; model_id:string})=>
      get_provider(provider_id)?.models.find(m=>m.model_id===model_id) ?? null,
  })
}
