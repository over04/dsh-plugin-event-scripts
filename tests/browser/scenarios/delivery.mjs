import assert from 'node:assert/strict'

export async function checkDelivery({page}, {trace, record, expect, releaseFirst}) {
  await page.exposeFunction('recordHookTrace',record)
  await page.evaluate(async () => {
    const stream = new EventSource('/api/dsh-plugin-event-scripts?stream=debug')
    const seen = new Set()
    stream.onmessage = ({data}) => {
      for (const item of JSON.parse(data).records) {
        if (seen.has(item.seq)) continue
        seen.add(item.seq)
        if (item.source === 'script' && item.text.startsWith('trace:')) void window.recordHookTrace(item.text.slice(6))
        else if (item.level === 'error') console.error('event-scripts: '+item.text)
      }
    }
    await new Promise((resolve,reject) => {stream.onopen = resolve; stream.onerror = reject})
    const rpc = async action => {
      const res = await fetch('/api/dsh-plugin-event-scripts', {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(action)})
      if (!res.ok) throw Error(await res.text())
      return res.json()
    }
    const [{id}] = await rpc({op:'list'})
    const { catalog } = await rpc({op:'add',id,name:'after',filename:'after',event:'prompt.afterSend'})
    for (const hook of catalog[0].hooks) {
      const file = await rpc({op:'read',id,path:hook.entry})
      const text = `export default async (event,ctx) => {
        ctx.get_run().log.info('trace:'+event.type+':'+event.text)
        if (event.type==='input.enter' && event.text==='TEST-replace') {
          const submission=ctx.get_run().submission
          submission.dispatch_policy='after_success'
          submission.send('DERIVED:first')
          submission.send('DERIVED:second')
          return null
        }
        if (event.type==='input.enter' && event.text==='TEST-rejected-image') {
          const {submission,media}=ctx.get_run()
          submission.send(await media.base64('shot.png','image/png','YWJj').as_image())
          return null
        }
        if (event.text === 'TEST-null') return null
        if (event.type === 'prompt.afterSend') return
        if (event.text === 'TEST-drop:enter') return null
        event.text += event.type === 'input.enter' ? ':enter' : ':before'
        return event
      }`
      await rpc({op:'save',id,path:hook.entry,revision:file.revision,text})
    }
    await rpc({op:'workspace',id,enabled:true})
  })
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
  releaseFirst()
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
  await submit('rejected-image')
  await page.getByText(/替换投递失败/).first().waitFor({timeout:15000})
  assert.equal((await composer.innerText()).trim(),'TEST-rejected-image')
  assert.equal(trace.some(x=>x.startsWith('prompt.')&&x.includes('TEST-rejected-image')),false)
  await submit('replace')
  await expect('model:derived-second')
  assert.equal(trace.some(s=>s.startsWith('prompt.')&&s.includes('DERIVED:')),false)
  assert.deepEqual(trace.filter(x=>x.startsWith('model:')),['model:one','model:three','model:two','model:click','model:derived-first','model:derived-second'])
  console.log('PASS: DSH Enter, queue, steer, model transport and afterSend',trace)
}
