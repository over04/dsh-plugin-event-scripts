import type { Collection, StorageOwner } from './storage.js'
import type { EventName } from './events.js'

/** 只读脚本目录，路径相对于工作区根目录。 */
export interface Directory {
  readonly path:string
  /** 列出目录中的文件与子目录。 */
  list():Promise<readonly {path:string; directory:boolean}[]>
  /** 读取工作区内的文本文件，目标必须是允许访问的常规文件。 */
  get_file(path:string):Promise<SourceFile>
}
/** 调用 read_text() 获取文件的 UTF-8 内容快照。 */
export interface SourceFile {
  readonly path:string; read_text():Promise<string>
}
/** 绑定元数据。enabled 表示绑定开关，与工作区总开关独立。 */
export interface HookSummary {readonly id:string; readonly name:string; readonly entry:string; readonly event:EventName; readonly enabled:boolean}
/** 脚本工作区。root 用于读取源文件，hooks 按绑定 ID 查询。 */
export interface ScriptWorkspace {
  readonly id:string; readonly name:string; readonly enabled:boolean
  readonly root:Directory; readonly hooks:Collection<string,HookSummary>
}
/** 当前绑定及其私有状态；跨绑定共享请使用 ctx.get_vars()。 */
export interface Hook extends HookSummary, StorageOwner { readonly workspace:ScriptWorkspace }
/** 一次独立的脚本调用。root_id 用于关联同一来源，deadline_ms 是绝对截止时间。 */
export interface HookRun {
  readonly id:string; readonly root_id:string; readonly deadline_ms:number; readonly hook:Hook
  /** 只写调试日志，不弹窗或改变 Hook 开关。 */
  readonly log:Readonly<Record<'info'|'warn'|'error',(text:string)=>void>>
}
/** 通知目标由宿主根据事件来源确定。 */
export interface Client {
  /** 向在线界面弹出即时提示。文本最多 500 字符；hold_ms 为 500～10000 毫秒。离线不补发。 */
  notify(message:string, options?:{level?:'info'|'success'|'warning'|'error'; hold_ms?:number}):void
}
/** 项目关闭后保留的标识与名称。 */
export interface ProjectSummary { readonly id:string; readonly name:string }
/** 仍可访问的项目及成员目录。 */
export interface Project extends ProjectSummary, StorageOwner {
  readonly root:{readonly path:string}
  readonly sessions:Collection<string,SessionSummary>
}
/** 项目中的会话标识，不会激活会话。 */
export interface SessionSummary {readonly id:string; readonly project_id:string}
