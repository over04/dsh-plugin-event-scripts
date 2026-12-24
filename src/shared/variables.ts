/** Pure variable operations shared by the host writer and the isolated test fixture. */
export const scopes = ['session','workspace','global'] as const
export const variableOps = ['get','exists','reset','set','compare_and_set','increment','decrement','set_if_greater','toggle','push','clear'] as const
type Scalar = string | number | boolean
type Value = Scalar | Scalar[]
type Operation = typeof variableOps[number]
export interface VariableRequest {
  scope:typeof scopes[number]; namespace:string; key:string; initial:unknown; action:Operation; args:unknown[]
}
export interface VariableChange {result?:Value; write?:Value; remove?:boolean}

export function variableKey(request:VariableRequest, profile:string, workspace:string, session?:string) {
  const {scope,namespace,key}=request
  if (scope==='session' && !session) throw Error('SESSION_UNAVAILABLE')
  const owner=scope==='global' ? '' : scope==='workspace' ? workspace : session
  return JSON.stringify(['variable',profile,scope,owner,namespace,key])
}

function scalar(value:unknown):value is Scalar {
  return typeof value==='string' || typeof value==='boolean' || (typeof value==='number' && Number.isFinite(value))
}
export function validVariable(value:unknown):value is Value {
  return scalar(value) || (Array.isArray(value) && value.every(scalar))
}
function matches(initial:Value, value:unknown):value is Value {
  if (!validVariable(value)) return false
  if (!Array.isArray(initial)) return typeof initial===typeof value
  if (!Array.isArray(value)) return false
  const kinds=new Set(initial.map(item=>typeof item))
  return !kinds.size || value.every(item=>kinds.has(typeof item))
}

export function evaluateVariable({initial,action,args}:VariableRequest, saved:unknown):VariableChange {
  if (!validVariable(initial)) throw Error('INVALID_VARIABLE_DEFAULT')
  const current=saved===undefined ? initial : saved
  if (action==='exists') return {result:saved!==undefined}
  if (action==='reset') return {remove:true}
  if (!matches(initial,current)) throw Error('VARIABLE_TYPE_MISMATCH')
  const [arg,next]=args
  switch (action) {
    case 'get': return {result:current}
    case 'set': if (matches(initial,arg)) return {write:arg}; break
    case 'compare_and_set':
      if (!matches(initial,arg) || !matches(initial,next)) break
      return JSON.stringify(current)===JSON.stringify(arg) ? {write:next,result:true} : {result:false}
    case 'increment': case 'decrement': {
      const by=args.length ? arg : 1
      if (typeof current!=='number' || typeof by!=='number') break
      const value=action==='increment' ? current+by : current-by
      if (!Number.isFinite(value)) throw Error('VARIABLE_OVERFLOW')
      return {write:value,result:value}
    }
    case 'set_if_greater':
      if (typeof current!=='number' || typeof arg!=='number' || !Number.isFinite(arg)) break
      return arg>current ? {write:arg,result:true} : {result:false}
    case 'toggle': if (typeof current==='boolean') return {write:!current,result:!current}; break
    case 'push':
      if (Array.isArray(current) && scalar(arg) && matches(initial,[arg])) {
        return {write:[...current,arg],result:current.length+1}
      }
      break
    case 'clear': if (Array.isArray(current)) return {write:[]}; break
  }
  throw Error('INVALID_VARIABLE_OPERATION')
}
