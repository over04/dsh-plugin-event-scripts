import type { VariableSchema } from '../shared/hooks.js'
import { scopes, validVariable, type VariableRequest } from '../shared/variables.js'
import { freeze } from './domain/values.js'

type Request = (op:string, args:object)=>Promise<unknown>

export function bindVariables(schema:VariableSchema, session:boolean, request:Request) {
  const {namespace}=schema
  if (typeof namespace!=='string' || !namespace.trim() || namespace.length>128) throw Error('INVALID_VARIABLE_NAMESPACE')
  const groups:Record<string,unknown>={}
  for (const scope of scopes) {
    const defaults=schema[scope]
    if (!defaults || (scope==='session' && !session)) continue
    const entries=Object.entries(defaults).map(([key,value])=>{
      if (!key || key.length>256 || !validVariable(value)) throw Error('INVALID_VARIABLE_DEFAULT: '+key)
      const initial=Array.isArray(value) ? [...value] : value
      const call=(action:VariableRequest['action'], ...args:unknown[])=>
        request('variable',{scope,namespace,key,initial,action,args})
      const handle={
        get:()=>call('get'), exists:()=>call('exists'), reset:()=>call('reset'),
        set:(v:unknown)=>call('set',v), compare_and_set:(old:unknown,next:unknown)=>call('compare_and_set',old,next),
        ...(typeof value==='number' ? {
          increment:(n=1)=>call('increment',n), decrement:(n=1)=>call('decrement',n),
          set_if_greater:(n:number)=>call('set_if_greater',n),
        } : {}),
        ...(typeof value==='boolean' ? {toggle:()=>call('toggle')} : {}),
        ...(Array.isArray(value) ? {push:(v:unknown)=>call('push',v),clear:()=>call('clear')} : {}),
      }
      return [key,freeze(handle)]
    })
    groups[scope]=freeze(Object.fromEntries(entries))
  }
  return freeze(groups)
}
