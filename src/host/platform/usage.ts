import type { Usage } from '../../shared/hooks.js'
import { record, count } from './records.js'

export function usageOf(value:unknown):Usage {
  const u=record(value)
  const input=count(u.inputTokens), output=count(u.outputTokens), total=count(u.totalTokens)
  return {input_tokens:input,output_tokens:output,total_tokens:total,cached_input_tokens:count(u.cacheReadTokens),
    cache_write_tokens:count(u.cacheWriteTokens),reasoning_tokens:count(u.reasoningTokens),partial:total===null||input===null||output===null}
}
export function sumUsage(values:readonly (Usage|null)[]):Usage {
  const sum:Usage=usageOf(null)
  const field=(key:Exclude<keyof Usage,'partial'>)=>{
    const numbers=values.map(v=>v?.[key]).filter((x):x is number=>typeof x==='number')
    return numbers.length?numbers.reduce((a,b)=>a+b,0):null
  }
  return !values.length?sum:{input_tokens:field('input_tokens'),output_tokens:field('output_tokens'),total_tokens:field('total_tokens'),
    cached_input_tokens:field('cached_input_tokens'),cache_write_tokens:field('cache_write_tokens'),reasoning_tokens:field('reasoning_tokens'),partial:values.some(v=>!v||v.partial)}
}

export function committedUsage(data:Record<string,unknown>):Usage|null {
  if ('message' in data) return data.usage ? usageOf(data.usage) : null
  if (Array.isArray(data.stream)) for (let i=data.stream.length-1;i>=0;i--) {
    const chunk=record(record(data.stream[i]).chunk)
    if (chunk.type==='usage') return usageOf(chunk.usage)
  }
  return null
}
