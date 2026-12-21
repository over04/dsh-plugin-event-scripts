/** 每个文件 default 导出一个异步函数。返回 null 只拦截本次操作。 */
export type Handler<E, R = E | null> = (event: E) => Promise<R>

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
