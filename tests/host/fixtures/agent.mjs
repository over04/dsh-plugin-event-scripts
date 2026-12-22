export const input = { type: 'input.enter', sessionId: 'session-1', text: '你好', timestamp: 1, mode: 'queue', attachmentCount: 0 }

export const submission = (fields={}) => ({...input,type:'input.beforeSubmit',submissionId:crypto.randomUUID(),source:'enter',...fields})

export function testAgent(h) {
  const sent=[], log=[]
  const agent={id:input.sessionId,status:'idle',inbox:{nextTurn:[],nextStep:[]},whenIdle:async()=>{},
    followup(message){sent.push(message)},steer(message){sent.push(message)},
    model:{current:()=>({provider:'b',model:'common'})},
    session:{id:input.sessionId,get seq(){return log.length},snapshotEvents:(_,end)=>log.slice(0,end)},
  }
  h.services.agents={get:id=>id===agent.id?agent:undefined}
  const append=(type,data)=>{
    const item={type,data,seq:log.length};log.push(item)
    h.listeners.get('session/event')(agent.session,item)
  }
  const pre=(messages,turn=1,step=1)=>h.listeners.get('agent/pre-step')(
    {agent,messages,turn,step,signal:new AbortController().signal},async()=>({kind:'enter',messages}))
  const frame=frame=>h.listeners.get('agent/assistant-stream')({agent,frame})
  return {agent,sent,log,append,pre,frame}
}

export function message(id,kind='user') {
  return {id,role:'user',source:{kind},content:[{type:'text',text:id}]}
}
