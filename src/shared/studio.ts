import { z } from 'zod'
import { labels, workspace } from './protocol.js'

const id=z.uuid(), name=z.string().trim().min(1).max(80).regex(/^[^\x00-\x1f]+$/)
export const bundle=z.strictObject({format:z.literal('dsh-script/1'),sdk:z.string(),workspace,files:z.array(z.strictObject({path:z.string().max(800),text:z.string().max(1048576)})).max(3000)})
export type Bundle=z.infer<typeof bundle>
export const sample=z.object({hook:z.string().optional(),event:z.record(z.string(),z.json()),expect:z.object({
  notifications:z.int().nonnegative().optional(),blocked:z.boolean().optional(),text:z.string().optional(),
  log:z.string().optional(),variable:z.record(z.string(),z.json()).optional(),
}).strict().optional()}).strict()
export const samples=z.array(sample).max(100)
export type Sample=z.infer<typeof sample>
export const mode=z.enum(['doctor','check','compile','verify','test','diagnose'])
const assist=z.object({action:z.literal('assist'),id,method:z.enum(['info','lint','format']),path:z.string().max(800),position:z.int().min(0).max(1048576),text:z.string().max(1048576)})
export type Assist=z.infer<typeof assist>
const edits=z.array(z.object({from:z.int(),to:z.int(),insert:z.string()}))
export const assistance=z.object({info:z.string().optional(),target:z.object({path:z.string(),line:z.int(),column:z.int(),offset:z.int()}).optional(),edits:edits.optional(),
  issues:z.array(z.object({from:z.int(),to:z.int(),message:z.string(),warning:z.boolean(),fixes:z.array(z.object({name:z.string(),edits}))})).optional()})
export const request=z.discriminatedUnion('action',[
  assist,
  z.object({action:mode,id,cases:samples.optional(),hookId:id.optional(),path:z.string().max(800).optional(),text:z.string().max(1048576).optional()}),
  z.object({action:z.enum(['history','export','status','preview']),id}),
  z.object({action:z.enum(['trash','repair','dismiss']),id,expected:z.string(),fingerprint:z.string().optional()}),
  z.object({action:z.literal('rollback'),id,version:id,expected:z.string()}),
  z.object({action:z.literal('snapshot'),id,version:id}),
  z.object({action:z.literal('saveCases'),id,text:z.string().max(1048576),revision:z.string()}),
  z.object({action:z.literal('label'),id,labels,expected:z.string()}),
  z.object({action:z.literal('move'),id,hookId:id.optional(),to:z.int().nonnegative(),expected:z.string()}),
  z.object({action:z.literal('duplicate'),id,name,experiment:z.boolean().optional()}),
  z.object({action:z.literal('import'),bundle,name}),
  z.object({action:z.literal('recover'),id,name}),
  z.object({action:z.literal('purge'),id}),
  z.object({action:z.literal('bin')}),
  z.object({action:z.literal('retention'),days:z.int().min(0).max(3650)}),
  z.object({action:z.enum(['metrics','variables','settings'])}),
  z.object({action:z.literal('reset'),entries:z.array(z.object({key:z.string(),version:id})).min(1).max(8192)}),
  z.object({action:z.literal('logging'),limit:z.int().min(100).max(5000),minutes:z.int().min(0).max(1440)}),
  z.object({action:z.literal('clear'),workspace:id.optional(),hook:id.optional()}),
])
export type RequestData=z.infer<typeof request>
export type Management=Extract<RequestData,{expected:string}|{action:'history'|'export'|'status'|'preview'|'snapshot'|'duplicate'|'import'|'recover'|'purge'|'bin'|'retention'}>
export const configItem=z.discriminatedUnion('type',[
  z.object({type:z.literal('number'),title:z.string(),default:z.number(),min:z.number().optional(),max:z.number().optional(),unit:z.string().optional()}),
  z.object({type:z.literal('boolean'),title:z.string(),default:z.boolean()}),
  z.object({type:z.literal('string'),title:z.string(),default:z.string().max(1024)})
])
export const configSchema=z.record(z.string().regex(/^[a-z][a-z0-9_]*$/i),configItem)
export type Schema=z.infer<typeof configSchema>
export function validateSettings(schema:Schema,stored:Record<string,unknown>={}){
  const values:Record<string,string|number|boolean>={}
  for(const key of Object.keys(stored)) if(!Object.hasOwn(schema,key))throw Error('未知配置：'+key)
  for(const [key,field] of Object.entries(schema)){
    const value=stored[key]??field.default
    if(typeof value!=='number'&&typeof value!=='boolean'&&typeof value!=='string')throw Error('配置无效：'+key)
    if(typeof value!==field.type || (field.type==='number' && typeof value==='number' && (value<(field.min??-Infinity)||value>(field.max??Infinity))))throw Error('配置类型或范围错误：'+key)
    values[key]=value
  }
  return values
}
export const issue=z.object({code:z.string(),message:z.string(),entry:z.string().optional(),hookId:z.string().optional(),line:z.number().optional(),column:z.number().optional()})
export type Issue=z.infer<typeof issue>
export const checkReport=z.object({status:z.enum(['passed','failed','untested','checked','compiled','simulated']),revision:z.string(),sdk:z.string(),
  checked:z.number(),compiled:z.number(),loaded:z.number(),tests:z.number(),assertions:z.number(),issues:z.array(issue),
  results:z.array(z.object({hook:z.string(),effects:z.array(z.json()),value:z.json().optional(),plan:z.json().optional(),ms:z.number()})),
  config:z.record(z.string(),configSchema),omitted:z.array(z.string())})
export type Report=z.infer<typeof checkReport>
