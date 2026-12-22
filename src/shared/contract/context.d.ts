import type { EventName, EventData, Editable, Mode } from './events.js'
import type { Settings } from './models.js'
import type { Writable } from './storage.js'
import type { MediaFactory } from './content.js'
import type { Attempt, Message, Session, Step, Submission, Turn } from './session.js'
import type { Client, Hook, HookRun, Project, ProjectSummary, ScriptWorkspace } from './workspace.js'

type WorkspaceEvent = Extract<EventName, `workspace.${string}` | `hook.${string}` | 'editor.saved'>
type ProjectEvent = Extract<EventName, `project.${string}`>
type WriteEvent = Editable | 'command.invoked'
type InputEvent = Extract<EventName, `input.${string}`>
export type EventOf<K extends EventName> = K extends EventName ? Readonly<{type:K; timestamp:number} & EventData[K]> &
  (K extends WorkspaceEvent | ProjectEvent ? {} : {readonly sessionId:string}) &
  (K extends Editable ? {text:string} & (K extends InputEvent ? {mode:Mode} : {}) : {}) : never
export type ScriptEvent = EventOf<EventName>
export type Handler<K extends EventName> = (event:EventOf<K>, ctx:Context<K>) =>
  K extends Editable ? Promise<EventOf<K> | null> :
  K extends 'command.invoked' ? Promise<null | {kind:'error'; text:string}> : Promise<void>

type AtStep<K> = Step & (K extends {attemptId:string} ? {readonly attempt:Attempt} : {})
type AtTurn<K> = Turn & (K extends {step:number} ? {readonly step:AtStep<K>} : {})
type EventSession<K extends EventName> = (K extends WriteEvent ? Writable<Session> & {readonly project:Writable<Project>|null} : Session) &
  (EventData[K] extends {turn:number} ? {readonly turn:AtTurn<EventData[K]>} : {}) &
  (K extends 'prompt.afterSend' ? {readonly message:Message} : {})
export type Context<K extends EventName> = {
  get_settings():Settings
  get_run():HookRun & (K extends WriteEvent ? {readonly hook:Writable<Hook>; readonly submission:Submission; readonly media:MediaFactory} : {})
} & (K extends WorkspaceEvent ? {get_workspace():ScriptWorkspace} :
    K extends ProjectEvent ? {get_project():K extends 'project.closed'?ProjectSummary:Project} : {get_session():EventSession<K>}) &
  (K extends InputEvent ? {get_client():Client} : {})
