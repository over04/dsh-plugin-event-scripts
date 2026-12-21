/** 每个文件 default 导出一个异步函数。只使用 event 的旧脚本可省略 ctx。 */
export type Handler<E, R = E | null> = (event: E, ctx: ScriptContext) => Promise<R>

/** 在 DSH 顶部显示提示，停留时间为毫秒（500–10000）。 */
export type Notify = (message: string, holdMs?: number) => void
export interface ScriptContext {
  readonly ui: {
    readonly notify: {
      info: Notify
      success: Notify
      warning: Notify
      error: Notify
    }
  }
  /** 写入宿主日志，自动带上工作区和 Hook 名称。 */
  readonly log: Record<'info' | 'warn' | 'error', (message: string) => void>
  readonly workspace: {
    readonly id: string
    readonly name: string
    /** 脚本项目根目录的绝对路径。 */
    readonly root: string
    readonly files: {
      /** 列出项目内的目录及支持的文本文件，路径相对于 root。 */
      list(): Promise<readonly { path: string; directory: boolean }[]>
      /** 读取已保存的 UTF-8 文本，使用相对路径，例如 src/utils/prompt.md。 */
      readText(path: string): Promise<string>
    }
  }
  readonly hook: { readonly id: string; readonly name: string; readonly entry: string }
}

interface EventBase {
  readonly sessionId: string
  readonly timestamp: number
  text: string
}

export interface InputEnterEvent extends EventBase {
  readonly type: 'input.enter'
  mode: 'queue' | 'steer'
  readonly attachmentCount: number
}

interface PromptEvent extends EventBase {
  readonly messageId: string
  readonly turn: number
  readonly step: number
}

export interface PromptBeforeSendEvent extends PromptEvent {
  readonly type: 'prompt.beforeSend'
}
export interface PromptAfterSendEvent extends PromptEvent {
  readonly type: 'prompt.afterSend'
}
export type InputEnterHandler = Handler<InputEnterEvent>
export type PromptBeforeSendHandler = Handler<PromptBeforeSendEvent>
export type PromptAfterSendHandler = Handler<Readonly<PromptAfterSendEvent>, void>
export type ScriptEvent = InputEnterEvent | PromptBeforeSendEvent | PromptAfterSendEvent
