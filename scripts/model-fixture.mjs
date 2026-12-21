import { createServer } from 'node:http'
import { EventEmitter, once } from 'node:events'
import assert from 'node:assert/strict'

/** Local Messages stream. Hold the first reply until the queue and steer prompts are admitted. */
export async function fixture(defaultReply = 'Local response ok') {
  const trace = [], bus = new EventEmitter()
  const first = Promise.withResolvers()
  function record(value) { trace.push(value); bus.emit(value) }
  const server = createServer(async (req,res) => {
    let raw = ''
    for await (const part of req) raw += part
    if (req.url === '/observe') { record(raw); res.end('ok'); return }
    if (!req.url.endsWith('/messages')) {
      res.writeHead(200,{'content-type':'application/json'}).end('{"data":[]}'); return
    }
    const body = JSON.parse(raw)
    const last = JSON.stringify(body.messages.at(-1))
    const key = last.includes('TEST-click:before') ? 'click' : ['one','two','three'].find(s => last.includes(`TEST-${s}:enter:before`))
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
    origin,
    close() { first.resolve(); server.close(); server.closeAllConnections() },
    async run(page) {
      await page.evaluate(async origin => {
        const rpc = async action => {
          const res = await fetch('/api/dsh-plugin-event-scripts', {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(action)})
          if (!res.ok) throw Error(await res.text())
          return res.json()
        }
        const [{id}] = await rpc({op:'list'})
        const { catalog } = await rpc({op:'add',id,name:'after',filename:'after',event:'prompt.afterSend'})
        for (const hook of catalog[0].hooks) {
          const file = await rpc({op:'read',id,path:hook.entry})
          const text = `export default async event => {
            await fetch('${origin}/observe',{method:'POST',body:event.type+':'+event.text})
            if (event.text === 'TEST-null') return null
            if (event.type === 'prompt.afterSend') return
            if (event.text === 'TEST-drop:enter') return null
            event.text += event.type === 'input.enter' ? ':enter' : ':before'
            return event
          }`
          await rpc({op:'save',id,path:hook.entry,revision:file.revision,text})
        }
      },origin)
      await page.getByText('新会话',{exact:true}).first().click()
      const composer = page.locator('[data-composer-input][contenteditable=true]').first()
      const submit = async (s, key='Enter') => {
        await composer.fill('TEST-'+s)
        await composer.press(key)
        await expect('input.enter:TEST-'+s)
      }
      await submit('null')
      assert.match(await composer.innerText(),/TEST-null/)
      await submit('one')
      await expect('model:one')
      await expect('prompt.afterSend:TEST-one:enter:before')
      await submit('drop')
      await submit('two')
      await submit('three','Control+Enter')
      await page.getByText('TEST-three:enter',{exact:false}).first().waitFor()
      assert.equal(trace.some(s=>s.startsWith('prompt.beforeSend:TEST-two') || s.startsWith('prompt.beforeSend:TEST-three')),false)
      first.resolve()
      for (const key of ['three','two']) {
        await expect('model:'+key)
        await expect(`prompt.afterSend:TEST-${key}:enter:before`)
      }
      await expect('prompt.beforeSend:TEST-drop:enter')
      assert.deepEqual(trace.filter(x=>x.startsWith('prompt.beforeSend:')), ['one','three','drop','two'].map(k=>`prompt.beforeSend:TEST-${k}:enter`))
      assert.equal(trace.filter(x=>x.startsWith('prompt.afterSend:')).length,3)
      await composer.fill('TEST-click')
      await page.getByRole('button',{name:'发送消息',exact:true}).click()
      await expect('prompt.afterSend:TEST-click:before')
      await expect('model:click')
      assert.equal(trace.includes('input.enter:TEST-click'),false)
      assert.deepEqual(trace.filter(x=>x.startsWith('model:')),['model:one','model:three','model:two','model:click'])
      console.log('PASS: DSH Enter, queue, steer, model transport and afterSend',trace)
    },
  }
}
