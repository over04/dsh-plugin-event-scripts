import type { CompletionContext } from '@codemirror/autocomplete'
import { events, hasTurn, hasStep, hasAttempt, hasSessionId, canSubmit } from '../../shared/events.js'
import type { Studio } from '../state/studio.js'

// Completion for generated parameters without a running TypeScript language server.
export function completeContext(studio: Studio, path: string, context: CompletionContext) {
  const token = context.matchBefore(/\b(?:ctx|context)(?:\.\w+(?:\([\w.]*\))?)*\.\w*/)
  const hook = studio.workspace?.hooks.find(h => h.entry === path)
  if (!token || !hook) return null
  const dot = token.text.lastIndexOf('.')
  const key = token.text.slice(0,dot).replace(/^context/,'ctx').replace(/get_vars\([\w.]+\)/,'get_vars()')
  const edit = canSubmit(hook.event)
  const {scope,message}=events[hook.event]
  const members:Record<string,Record<string,string>> = {
    ctx: {get_config:'() → 脚本参数',get_settings:'() → Settings', get_run:'() → HookRun',
      get_script_workspace:'() → ScriptWorkspace',get_client:'() → Client',get_vars:'(schema) → Variables',
      ...(scope==='workspace' ? {get_workspace:'() → ScriptWorkspace'} : scope==='session' ? {get_session:'() → Session'} : {get_project:scope==='closed'?'() → ProjectSummary':'() → Project'}),
      ...(scope==='member' ? {get_session_ref:'() → 会话标识'} : {}),
      ...(hasTurn(hook.event) ? {get_turn:'() → Turn'} : {}),
      ...(hasStep(hook.event) ? {get_step:'() → Step'} : {}),
      ...(hasAttempt(hook.event) ? {get_attempt:'() → Attempt'} : {}),
      ...(message ? {get_message:'() → Message'} : {}),
      ...(edit ? {get_submission:'() → Submission',get_media:'() → MediaFactory'} : {})},
    'ctx.get_vars()':{global:'当前配置的全局变量',workspace:'脚本工作区变量',...(hasSessionId(hook.event)?{session:'会话变量'}:{})},
    'ctx.get_session_ref()':{id:'关联会话标识'},
    'ctx.get_message()':{id:'消息标识',role:'消息角色',text:'消息文本',seq:'事件序号',content:'消息内容',session:'来源会话',quote:'(range?)'},
    'ctx.get_attempt()':{id:'请求标识',step:'触发步骤',usage:'本次尝试用量'},
    'ctx.get_run()': {log:'调试日志',hook:'脚本绑定',id:'执行标识',root_id:'来源标识',deadline_ms:'截止时间',...(edit ? {submission:'本次提交',media:'媒体数据源'} : {})},
    'ctx.get_run().log': {info:'(text)', warn:'(text)', error:'(text)'},
    'ctx.get_run().hook': {id:'标识',name:'名称',entry:'脚本路径',workspace:'脚本工作区',state:'绑定状态',cache:'绑定缓存'},
    'ctx.get_settings()': {providers:'Provider[]', get_models:'() → Model[]', get_model:'(ref) → Model | null', get_provider:'(id) → Provider | null'},
    'ctx.get_session()': {kind:'会话归属类型',id:'会话标识',...(message?{message:'触发消息'}:{}),cwd:'工作目录',selected_model:'模型引用',usage:'累计用量',context:'上下文容量',state:'会话状态',cache:'会话缓存',
      commands:'命令目录',project:'所属项目',messages:'消息集合',turns:'轮次集合',...(hasTurn(hook.event) ? {turn:'触发轮次'} : {})},
    'ctx.get_client()': {notify:'(message, options?)'},
    'ctx.get_project()': {id:'项目标识',name:'项目名称',...(scope==='closed'?{}:{root:'项目目录',sessions:'会话成员',state:'项目状态',cache:'项目缓存'})},
    'ctx.get_session().commands': {get:'(name)',query:'()',parse:'(line)'},
    'ctx.get_session().cwd': {path:'工作目录',get_file:'(path)',get_directory:'(path)'},
    'ctx.get_session().turn': {number:'轮次',usage:'轮次用量',steps:'步骤集合',...(hasStep(hook.event)?{step:'触发步骤'}:{})},
    'ctx.get_session().turn.step': {number:'步骤',usage:'步骤用量',locked_model:'执行模型',attempts:'请求尝试',...(hasAttempt(hook.event)?{attempt:'触发尝试'}:{})},
    'ctx.get_run().media':{bytes:'(name, media_type, bytes)',base64:'(name, media_type, data)'},
    'ctx.get_workspace()': {id:'标识',name:'名称',enabled:'启用状态',root:'根目录',hooks:'绑定集合'},
  }
  if (edit) members['ctx.get_run().submission'] = {send:'(content) → Pending',content:'原件',intents:'投递意图',mode:'投递模式',original_policy:'原件策略',dispatch_policy:'顺序策略',discard:'()',preview:'()'}
  members['ctx.get_turn()']=members['ctx.get_session().turn']
  members['ctx.get_step()']=members['ctx.get_session().turn.step']
  members['ctx.get_script_workspace()']=members['ctx.get_workspace()']
  if (edit) {
    members['ctx.get_media()']=members['ctx.get_run().media']
    members['ctx.get_submission()']=members['ctx.get_run().submission']
  }
  const root=key.split('.')[1]?.split('(')[0]
  if (root && !Object.hasOwn(members.ctx,root)) return null
  const options = Object.entries(members[key] ?? {}).map(([label,detail]) =>
    ({ label, detail, type:detail.startsWith('(') ? 'function' : 'property' }))
  return options.length ? { from:token.from + dot + 1, options } : null
}

export function completeEvent(studio: Studio, path: string, context: CompletionContext) {
  const token = context.matchBefore(/\bevent\.(?:usage\.(?:cache\.)?)?\w*/)
  const hook = studio.workspace?.hooks.find(h => h.entry === path)
  if (!token || !hook) return null
  if (token.text.startsWith('event.usage.')) {
    if (!events[hook.event].fields.includes('usage:Usage')) return null
    const cache=token.text.startsWith('event.usage.cache.')
    const fields:Record<string,string>=cache ? {kind:'known / unknown',rate:'已知时 0～1',prompt_tokens:'已知时提示词总量',reason:'未知原因'} :
      {cache:'缓存命中率',input_tokens:'普通输入',cached_input_tokens:'缓存读取',cache_write_tokens:'缓存写入',output_tokens:'输出',reasoning_tokens:'推理',total_tokens:'合计',partial:'基本计数不完整'}
    return {from:token.from+token.text.lastIndexOf('.')+1,options:Object.entries(fields).map(([label,detail])=>({label,detail,type:'property'}))}
  }
  const fields = { timestamp:'number', type:hook.event, ...(events[hook.event].scope!=='session' ? {} : { sessionId:'string' }),
    ...Object.fromEntries(events[hook.event].fields.split('; ').map(field => field.split(':'))) }
  return { from:token.from + 'event.'.length, options:Object.entries(fields).map(([label,detail]) => ({ label, detail, type:'property' })) }
}
