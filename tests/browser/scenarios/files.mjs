import assert from 'node:assert/strict'

export async function debugFiles({ page, btn, field, text, panel }) {
  const right = async (path,label) => {
    await panel.locator(`.es-file-open[title="${path}"]`).click({button:'right'})
    await text(label).click()
  }
  await right('src/utils','新建文件')
  await field('例如：format.ts').fill('sample.ts')
  await btn('创建').click()
  await panel.getByRole('tab',{name:'sample.ts'}).waitFor()
  await right('src/utils/sample.ts','复制')
  await right('src/utils','粘贴')
  await right('src/utils/sample 副本.ts','剪切')
  await right('src/hooks','粘贴')
  await right('src/hooks/sample 副本.ts','删除')
  await page.getByRole('dialog').getByRole('button',{name:'删除',exact:true}).click()
  await panel.locator('.es-file-open[title="src/hooks/sample 副本.ts"]').waitFor({state:'hidden'})
  const send = () => page.evaluate(async () => {
    const op = async (op,params) => {
      const res = await fetch('/api/dsh-plugin-event-scripts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,...params})})
      if (!res.ok) throw Error(await res.text())
      return res.json()
    }
    const [{id,hooks}] = await op('list')
    if (!hooks.length) {
      const {entry:path} = await op('add',{id,name:'检查输入',event:'input.enter',filename:'enter'})
      const {revision} = await op('read',{id,path})
      await op('save',{id,path,revision,text:`export default async (event, context) => {context.get_run().log.info('hello'); context.get_run().log.error('oops'); return event}`})
    }
    await op('workspace',{id,enabled:true})
    await op('compose',{event:{type:'input.beforeSubmit',source:'enter',submissionId:crypto.randomUUID(),mode:'queue',text:'test',sessionId:'demo',timestamp:Date.now(),attachmentCount:0}})
  })
  await send()
  await btn('调试').click()
  await text('hello').waitFor()
  await field('搜索日志、脚本或会话').fill('检查输入 hello')
  assert.equal(await panel.locator('.es-log').count(),1)
  await field('搜索日志、脚本或会话').clear()
  await panel.locator('.es-levels [data-level=error]').click()
  await send()
  await panel.locator('.es-log[data-level=error]').nth(1).waitFor()
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({colorScheme:'dark'})
  await page.locator('body[data-ds-dark-theme]').waitFor()
  assert.ok(await panel.locator('.es-debug').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  await panel.locator('.es-log-line').first().click()
  await btn('打开脚本').click()
  await panel.getByRole('tab',{name:'enter.ts'}).waitFor()
  console.log('PASS: file clipboard, debug history, filtering, live SSE, narrow layout and source navigation')
}
