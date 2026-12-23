import assert from 'node:assert/strict'

export async function debugFilters({ page, shot, btn, field, text, panel, rpc }) {
  await btn('编辑工作区').click()
  await btn('添加 Hook').click()
  await field('例如：自动整理输入').fill('检查输入')
  await field('clean-input').fill('check-input')
  await btn('创建').click()
  await panel.getByRole('tab',{name:'check-input.ts'}).waitFor()
  const [{id,hooks}] = await rpc({op:'list'})
  const save = async (path,source) => {
    const {revision} = await rpc({op:'read',id,path})
    await rpc({op:'save',id,path,revision,text:source})
  }
  await save(hooks[0].entry,[
    "import type { Handler } from 'dsh-event-scripts'",
    "",
    "const handler: Handler<'input.enter'> = async (event, context) => {",
    "  context.get_run().log.info('收到回车输入')",
    "  if (event.text.startsWith('/draft ')) {",
    "    context.get_run().log.warn('已拦截草稿，未发送')",
    "    context.get_client().notify('草稿已保留')",
    "    return null",
    "  }",
    "  context.get_run().log.info('输入检查通过')",
    "  return event",
    "}",
    "",
    "export default handler",
  ].join('\n'))
  const before = await rpc({op:'add',id,event:'prompt.beforeSend',name:'整理提示词',filename:'trim'})
  const after = await rpc({op:'add',id,event:'prompt.afterSend',name:'记录响应',filename:'response'})
  await save(before.entry,"export default async (event,ctx) => {event.text=event.text.trim(); ctx.get_run().log.info('提示词已整理'); return event}")
  await save(after.entry,"export default async (event,ctx) => {ctx.get_run().log.info('模型开始响应，第 ' + event.turn + ' 轮')}")
  await rpc({op:'workspace',id,enabled:true})
  await rpc({op:'compose',event:{type:'input.beforeSubmit',source:'enter',submissionId:crypto.randomUUID(),mode:'queue',sessionId:'archived-demo',text:'/draft 备忘',timestamp:Date.now(),attachmentCount:0}})
  await text('新会话').click()
  const composer = page.locator('[data-composer-input][contenteditable=true]').first()
  await composer.fill('整理今天的工作计划')
  const submitted = page.waitForRequest(req => req.url().endsWith('/api/dsh-plugin-event-scripts') && req.method()==='POST' && req.postDataJSON().op==='compose')
  await composer.press('Enter')
  const {event} = (await submitted).postDataJSON()
  await text('今日工作计划').waitFor({timeout:15000})
  await rpc({op:'compose',event:{...event,submissionId:crypto.randomUUID(),text:'/draft 校对计划'}})
  if (process.env.DSH_CAPTURE) await text('草稿已保留').waitFor()
  await text('草稿已保留').waitFor({state:'hidden'})
  await text('事件脚本').click()
  const entry = panel.locator('.es-file-open[title="src/hooks/check-input.ts"]')
  await entry.click()
  await panel.locator('.cm-content').filter({hasText:'收到回车输入'}).waitFor()
  if (process.env.DSH_CAPTURE) await page.setViewportSize({width:1400,height:540})
  await shot('workbench',panel)
  if (process.env.DSH_CAPTURE) await page.setViewportSize({width:1400,height:880})
  await entry.click({button:'right'})
  await text('查看 Hook 日志').waitFor()
  await shot('files',page.getByRole('menu').filter({hasText:'查看 Hook 日志'}).last())
  await page.keyboard.press('Escape')
  await page.setViewportSize({width:1580,height:580})
  await btn('调试').click()
  const rows = panel.locator('.es-log-line')
  await rows.filter({hasText:'模型开始响应'}).waitFor()
  assert.equal(await rows.first().evaluate(row=>row.offsetHeight),30)
  const draft = rows.filter({hasText:'已拦截草稿'}).first()
  await draft.click()
  const details = panel.locator('.es-inspector')
  await details.getByText(event.sessionId,{exact:true}).waitFor()
  const session = await details.locator('button[title="仅看此会话"]').innerText()
  const dsh = await details.locator('dt').filter({hasText:'DSH 工作区'}).evaluate(el=>el.nextElementSibling.textContent)
  assert.notEqual(dsh,'未归属工作区')
  assert.notEqual(session,event.sessionId)
  const choose = async (name,query) => {
    await btn('筛选'+name).click()
    const search = field('搜索'+name)
    if (name === '事件') await shot('filters',page.locator('.es-filter-menu'))
    await search.fill(query)
    await page.locator('.es-filter-menu .es-filter-item').first().waitFor()
    await search.press('Enter')
    await search.waitFor({state:'hidden'})
  }
  await choose(' DSH 工作区',dsh)
  assert.equal(await rows.filter({hasText:'archived-demo'}).count(),0)
  await choose('会话',event.sessionId)
  await shot('debug',panel)
  await btn('关闭详情').click()
  await choose('脚本工作区','会话事件')
  await choose(' Hook','check-input')
  await choose('事件','input.enter')
  await field('搜索日志、脚本或会话').fill('检查输入 草稿')
  assert.equal(await rows.count(),1)
  await btn('重置筛选').click()
  await rows.filter({hasText:'archived-demo'}).first().waitFor()
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({colorScheme:'dark'})
  await page.locator('body[data-ds-dark-theme]').waitFor()
  assert.ok(await panel.locator('.es-debug').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  await shot('mobile-debug',panel)
  await draft.click()
  await details.getByRole('button',{name:'打开脚本'}).click()
  await panel.getByRole('tab',{name:'check-input.ts'}).waitFor()
  await shot('mobile',panel)
  console.log('PASS: DSH workspace + session, searchable script / hook / event, 30px ledger, details and narrow layout')
}
