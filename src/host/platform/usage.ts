import type { CacheUsage, Usage } from '../../shared/hooks.js'
import { record, count } from './records.js'

type Counts = Omit<Usage,'cache'>
function ratio(prompt:number, read:number):CacheUsage {
  if (!Number.isSafeInteger(prompt) || prompt<read) return {kind:'unknown',reason:'inconsistent'}
  return prompt===0 ? {kind:'unknown',reason:'empty'} : {kind:'known',prompt_tokens:prompt,rate:read/prompt}
}

/** 缓存写未上报时，仅用确切的总量减输出补足分母，绝不把缺失的缓存读当作零。 */
export function cacheOf(u:Counts):CacheUsage {
  const {input_tokens:input, cached_input_tokens:read, cache_write_tokens:write, total_tokens:total, output_tokens:output}=u
  if (input===null || read===null) return {kind:'unknown',reason:'missing'}
  const exact=total!==null && output!==null ? total-output : undefined
  const known=input+read+(write??0)
  if (exact!==undefined && (exact<known || (write!==null && known!==exact))) {
    return {kind:'unknown',reason:'inconsistent'}
  }
  if (write===null && exact===undefined) return {kind:'unknown',reason:'missing'}
  return ratio(exact??known,read)
}

export function usageOf(value:unknown):Usage {
  const u=record(value)
  const input=count(u.inputTokens), output=count(u.outputTokens), total=count(u.totalTokens)
  const counts={input_tokens:input, output_tokens:output, total_tokens:total, cached_input_tokens:count(u.cacheReadTokens),
    cache_write_tokens:count(u.cacheWriteTokens), reasoning_tokens:count(u.reasoningTokens), partial:total===null||input===null||output===null}
  return {...counts,cache:cacheOf(counts)}
}

export function sumUsage(values:readonly (Usage|null)[]):Usage {
  if (!values.length) return usageOf(null)
  const field=(key:Exclude<keyof Counts,'partial'>)=>{
    const numbers=values.map(v=>v?.[key]).filter((x):x is number=>typeof x==='number')
    return numbers.length?numbers.reduce((a,b)=>a+b,0):null
  }
  const read=field('cached_input_tokens')
  let prompt=0, failure:CacheUsage|undefined
  for (const v of values) {
    if (!v) {failure={kind:'unknown',reason:'missing'};break}
    if (v.cache.kind==='known') prompt+=v.cache.prompt_tokens
    else if (v.cache.reason!=='empty') {failure=v.cache;break}
  }
  return {input_tokens:field('input_tokens'),output_tokens:field('output_tokens'),total_tokens:field('total_tokens'),
    cached_input_tokens:read,cache_write_tokens:field('cache_write_tokens'),reasoning_tokens:field('reasoning_tokens'),
    partial:values.some(v=>!v||v.partial),cache:failure??ratio(prompt,read??0)}
}

export function committedUsage(data:Record<string,unknown>):Usage|null {
  if ('message' in data) return data.usage ? usageOf(data.usage) : null
  if (Array.isArray(data.stream)) for (let i=data.stream.length-1;i>=0;i--) {
    const chunk=record(record(data.stream[i]).chunk)
    if (chunk.type==='usage') return usageOf(chunk.usage)
  }
  return null
}
