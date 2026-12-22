import type { CompletionContext } from '@codemirror/autocomplete'
import { events, workspaceEvent, projectEvent, canSubmit } from '../../shared/events.js'
import type { Studio } from '../state/studio.js'

// Completion for generated parameters without a running TypeScript language server.
export function completeContext(studio: Studio, path: string, context: CompletionContext) {
  const token = context.matchBefore(/\b(?:ctx|context)(?:\.\w+(?:\(\))?)*\.\w*/)
  const hook = studio.workspace?.hooks.find(h => h.entry === path)
  if (!token || !hook) return null
  const dot = token.text.lastIndexOf('.')
  const key = token.text.slice(0,dot).replace(/^context/,'ctx')
  const edit = canSubmit(hook.event)
  const fields = events[hook.event].fields
  const members:Record<string,Record<string,string>> = {
    ctx: {get_settings:'() → Settings', get_run:'() → HookRun',
      ...(workspaceEvent(hook.event) ? {get_workspace:'() → ScriptWorkspace'} : projectEvent(hook.event) ? {get_project:'() → Project'} : {get_session:'() → Session'}),
      ...(hook.event.startsWith('input.') ? {get_client:'() → Client'} : {})},
    'ctx.get_run()': {log:'调试日志',hook:'脚本绑定',id:'执行标识',root_id:'来源标识',deadline_ms:'截止时间',...(edit ? {submission:'本次提交',media:'媒体数据源'} : {})},
    'ctx.get_run().log': {info:'(text)', warn:'(text)', error:'(text)'},
    'ctx.get_run().hook': {id:'标识',name:'名称',entry:'脚本路径',workspace:'脚本工作区',state:'绑定状态',cache:'绑定缓存'},
    'ctx.get_settings()': {providers:'Provider[]', get_models:'() → Model[]', get_model:'(ref) → Model | null', get_provider:'(id) → Provider | null'},
    'ctx.get_session()': {id:'会话标识',cwd:'工作目录',selected_model:'模型引用',usage:'累计用量',context:'上下文容量',state:'会话状态',cache:'会话缓存',
      commands:'命令目录',project:'所属项目',messages:'消息集合',turns:'轮次集合',...(fields.includes('turn:number') ? {turn:'触发轮次'} : {})},
    'ctx.get_client()': {notify:'(message, options?)'},
    'ctx.get_project()': {id:'项目标识',name:'项目名称',...(hook.event==='project.closed'?{}:{root:'项目目录',sessions:'会话成员',state:'项目状态',cache:'项目缓存'})},
    'ctx.get_session().commands': {get:'(name)',query:'()',parse:'(line)'},
    'ctx.get_session().cwd': {path:'工作目录',get_file:'(path)',get_directory:'(path)'},
    'ctx.get_session().turn': {number:'轮次',usage:'轮次用量',steps:'步骤集合',...(fields.includes('step:number')?{step:'触发步骤'}:{})},
    'ctx.get_session().turn.step': {number:'步骤',usage:'步骤用量',locked_model:'执行模型',attempts:'请求尝试'},
    'ctx.get_run().media':{bytes:'(name, media_type, bytes)',base64:'(name, media_type, data)'},
    'ctx.get_workspace()': {id:'标识',name:'名称',enabled:'启用状态',root:'根目录',hooks:'绑定集合'},
  }
  if (edit) members['ctx.get_run().submission'] = {send:'(content) → Pending',content:'原件',intents:'投递意图',mode:'投递模式',original_policy:'原件策略',dispatch_policy:'顺序策略',discard:'()',preview:'()'}
  const options = Object.entries(members[key] ?? {}).map(([label,detail]) =>
    ({ label, detail, type:detail.startsWith('(') ? 'function' : 'property' }))
  return options.length ? { from:token.from + dot + 1, options } : null
}

export function completeEvent(studio: Studio, path: string, context: CompletionContext) {
  const token = context.matchBefore(/\bevent\.\w*/)
  const hook = studio.workspace?.hooks.find(h => h.entry === path)
  if (!token || !hook) return null
  const fields = { timestamp:'number', type:hook.event, ...(workspaceEvent(hook.event)||projectEvent(hook.event) ? {} : { sessionId:'string' }),
    ...Object.fromEntries(events[hook.event].fields.split('; ').map(field => field.split(':'))) }
  return { from:token.from + 'event.'.length, options:Object.entries(fields).map(([label,detail]) => ({ label, detail, type:'property' })) }
}
