import type { Collection, StorageOwner } from './storage.js'
import type { Project } from './workspace.js'
import type { Attachment, Content, Part, Quote, WorkingDirectory } from './content.js'
import type { ModelRef, Usage } from './models.js'
import type { Mode } from './events.js'

export interface Command {
  readonly name:string; readonly description:string; readonly accepts_attachments:boolean
  prepare(raw_input:string,attachments?:readonly Attachment[]):CommandCall
}
export interface CommandCall {
  readonly kind:'command'; readonly command:Command; readonly raw_input:string; readonly attachments:readonly Attachment[]
}
export interface CommandCatalog extends Collection<string,Command> { parse(line:string):Promise<CommandCall | null> }
export interface Session extends StorageOwner {
  readonly cwd:WorkingDirectory | null
  readonly project:Project | null; readonly commands:CommandCatalog
  readonly id:string; readonly selected_model:ModelRef | null; readonly usage:Usage
  readonly context:{readonly limit_tokens:number | null}
  readonly turns:Collection<number,Turn>; readonly messages:Collection<string,Message>
}
export interface Turn {
  readonly number:number; readonly session:Session; readonly usage:Usage; readonly steps:Collection<number,Step>
}
export interface Step {
  readonly number:number; readonly turn:Turn; readonly usage:Usage; readonly locked_model:ModelRef | null
  readonly attempts:Collection<string,Attempt>
}
export interface Attempt {readonly id:string; readonly step:Step; readonly usage:Usage | null}
export interface Message {
  readonly id:string; readonly session:Session; readonly role:'user'|'assistant'|'tool'; readonly seq:number
  readonly text:string; readonly content:Content
  quote(range?:{start:number; end:number}):Quote
}

export interface Pending {readonly index:number; readonly kind:'message'}
export interface Submission {
  readonly session:Session; readonly content:Content; readonly intents:readonly Pending[]
  mode:Mode; original_policy:'first' | 'each' | 'manual'; dispatch_policy:'enqueue' | 'after_success'
  send(content:Part | Content):Pending
  discard():void
  preview():Promise<{readonly message_count:number; readonly bytes:number; readonly errors:readonly string[]}>
}
