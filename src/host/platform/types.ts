export interface SessionLog {
  header?:{agentPreset?:string;delegationDepth?:number}
  id:string; seq?:number
  requestContext?():unknown
  readEvents?(from?:number,to?:number):Promise<readonly LogEvent[]>
  snapshotEvents?(from?:number,to?:number):readonly LogEvent[]
}
export interface LogEvent {type:string; seq?:number; data:unknown}

// Structural subset of the installed agent runtime.
export interface Block {type:string; text?:string; attachment?:unknown; offloaded?:boolean}
export interface Message {id:string; role:string; source:{kind:string}; content:readonly Block[]}
export interface Agent {
  session?:SessionLog; model?:{current():unknown}
  followup?(msg:Message):void; steer?(msg:Message):void
  id: string
  status: 'idle' | 'running'
  inbox: { nextTurn: readonly Message[]; nextStep: readonly Message[] }
  whenIdle(): Promise<void>
  wake?: () => void
  wakeDriver?: () => void
}
interface Step {
  agent: Agent; turn: number; step: number; messages: Message[]; signal: AbortSignal; modelSelection?:unknown
}
type Decision = { kind: 'reject' } | { kind: 'enter'; messages: Message[]; startsRequestSeries?: true }
export type Dispose = () => unknown
export interface SignalMap {
  'domain/changed':[unknown]
  'llm/models-updated':[]; 'llm/adapters-updated':[]
  'session/event':[SessionLog,LogEvent]
  'agent/created':[{agent:Agent;source:string}]
  'agent/disposed':[{agent:Agent}]
  'agent/status':[{agent:Agent;status:string}]
  'agent/turn-stopping':[{agent:Agent;turn:number}]
  'agent/error':[{agent:Agent;turn:number;step:number;error:unknown}]
  'agent/inbox/inserted':[{agent:Agent;message:Message}]
  'agent/inbox/claimed':[{agent:Agent;message:Message;turn:number}]
  'agent/inbox/discarded':[{agent:Agent;message:Message}]
  'agent/assistant-stream':[{agent:Agent;frame:Record<string,unknown>}]
}
export interface AgentEvents {
  on(name: 'agent/pre-step', callback: (step: Step, next: () => Promise<Decision>) => Promise<Decision>): Dispose
  on<K extends keyof SignalMap>(name:K,callback:(...args:SignalMap[K])=>void):Dispose
}

interface Invocation {commandId:string; agent:Agent; rawInput:string; attachments:readonly Block[]; signal:AbortSignal}
export interface CommandService {
  list(agent:Agent):readonly unknown[]
  register(definition:{name:string;description:string;recordInput:false;input:{hint:string;attachments:true};
    handler:(input:Invocation)=>Promise<{kind:'success'}|{kind:'error';text:string}>}):()=>void
}

export interface AttachmentService {
  admitEncodedFile(input:{name:string;data:string}):Promise<unknown>
  admitPromptContent(parts:readonly unknown[]):Promise<Block[]>
}

export type Services = {
  sandbox?:import('../isolation/process.js').ProcessSandbox
  attachments?:AttachmentService
  workingDirectory?:{
    get(session:SessionLog):string
    environment?(session:SessionLog):unknown
    host?(session:SessionLog):unknown
  }
  commands?:CommandService
  workspaceRegistry?:{
    list():readonly unknown[]
    environments?:{mainDirectory(id:string):string}
  }
  agents?:{get(id:string):Agent|undefined}
  llm?:{
    listProviders():unknown[]
    listModels(id:string):Promise<readonly unknown[]>
    resolveModelInfo?(provider:string,model:string,signal?:AbortSignal):Promise<unknown>
  }
}
