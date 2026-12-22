import { createServer } from 'node:http'
import { EventEmitter, once } from 'node:events'

/** Local Messages stream. Hold the first reply until the queue and steer prompts are admitted. */
export async function fixture(defaultReply = 'Local response ok') {
  const trace = [], bus = new EventEmitter()
  const first = Promise.withResolvers()
  function record(value) { trace.push(value); bus.emit(value) }
  const server = createServer(async (req,res) => {
    let raw = ''
    for await (const part of req) raw += part
    if (!req.url.endsWith('/messages')) {
      res.writeHead(200,{'content-type':'application/json'}).end('{"data":[]}'); return
    }
    const body = JSON.parse(raw)
    const last = JSON.stringify(body.messages.at(-1))
    const key = last.includes('DERIVED:second')?'derived-second':last.includes('DERIVED:first')?'derived-first':last.includes('TEST-click:before') ? 'click' : ['one','two','three'].find(s => last.includes(`TEST-${s}:enter:before`))
    if (body.tools?.length) record('model:'+(key ?? 'unexpected'))
    if (key === 'one') await first.promise
    const stream = [
      {type:'message_start',message:{id:'local',type:'message',role:'assistant',model:body.model,content:[],usage:{input_tokens:5,output_tokens:0}}},
      {type:'content_block_start',index:0,content_block:{type:'text',text:''}},
      {type:'content_block_delta',index:0,delta:{type:'text_delta',text:key ? 'Local response '+key : defaultReply}},
      {type:'content_block_stop',index:0},
      {type:'message_delta',delta:{stop_reason:'end_turn'},usage:{output_tokens:5}},
      {type:'message_stop'},
    ]
    res.writeHead(200,{'content-type':'text/event-stream'})
    res.end(stream.map(frame => `event: ${frame.type}\ndata: ${JSON.stringify(frame)}\n\n`).join(''))
  })
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const origin = `http://127.0.0.1:${server.address().port}`
  async function expect(value) {
    if (trace.includes(value)) return
    await once(bus, value, { signal:AbortSignal.timeout(8000) }).catch(() => {
      throw Error(`Missing ${value}, actual: ${JSON.stringify(trace)}`)
    })
  }
  return {
    origin, trace, record, expect, releaseFirst: () => first.resolve(),
    close() { first.resolve(); server.close(); server.closeAllConnections() },
  }
}
