/** Exercise the installed Web client in a disposable DSH home, never in the user's profile. */
import assert from 'node:assert/strict'
import { execFile, spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdir, mkdtemp, realpath, rm } from 'node:fs/promises'
import { homedir, tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { promisify } from 'node:util'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { fixture } from './model-fixture.mjs'

const project = resolve(import.meta.dirname,'..')
const root = await realpath(tmpdir())
const cwd = await mkdtemp(join(root, 'event-scripts-browser-'))
const runtime = process.env.DSH_WEB_CLI || join(homedir(), '.dsh-plugin-tools', 'runtimes', 'cli',
  `${process.platform}-${process.arch}-node${process.versions.node}`, '0.3.0-rc.4/node_modules/@deepseek-ai/dsh/lib/bin.js')
const mock = await fixture(process.argv.includes('--debug-filters') ? '今日工作计划' : undefined)
const env = { PATH:process.env.PATH, LANG:'zh_CN.UTF-8', HOME:cwd, USERPROFILE:cwd, DSH_HOME:join(cwd,'dsh'), DEEPSEEK_BASE_URL:mock.origin+'/anthropic',
  CI:'1', DEEPSEEK_API_KEY:'local-ui-fixture-only', npm_config_manage_package_manager_versions:'false', npm_config_ignore_scripts:'true' }
const plugin = async (...args) => promisify(execFile)(process.execPath,[runtime,'plugin','--profile','web',...args],{cwd,env,timeout:90000})
const clear = s => s.replace(/token=[\w-]+/g, 'token=…')
let child, browser, page, log = '', installed = false
async function shot(name, target) {
  if (!process.env.DSH_CAPTURE) return
  const dir = join(project, 'docs/screenshots')
  await mkdir(dir,{recursive:true})
  const data = await (target ?? page).screenshot({animations:'disabled'})
  await sharp(data).webp({quality:92}).toFile(join(dir, `${name}.webp`))
}
try {
  await plugin('add',process.env.DSH_TEST_PACKAGE ? resolve(process.env.DSH_TEST_PACKAGE) : project,'--ignore-scripts')
  installed = true
  child = spawn(process.execPath,[runtime,'web','--host','127.0.0.1','--port','0','--no-open'],{cwd,env,stdio:['ignore','pipe','pipe']})
  const url = await new Promise((resolve,reject) => {
    const timer = setTimeout(() => reject(Error('DSH startup timeout')),45000)
    const read = data => {
      log += data
      const url = log.match(/http:\/\/127[.]0[.]0[.]1:\d+\/\?token=[\w-]+/)
      if (url) { clearTimeout(timer); resolve(url[0]) }
    }
    child.stdout.on('data',read); child.stderr.on('data',read)
    child.once('exit', () => {clearTimeout(timer); reject(Error('DSH exit'))})
  })
  browser = await chromium.launch({channel:process.env.DSH_BROWSER || 'chrome', headless:true})
  page = await browser.newPage({locale:'zh-CN',viewport:{width:1400,height:880}})
  page.setDefaultTimeout(6000)
  const errors = []
  page.on('pageerror',e => {errors.push(clear(e.message)); console.error(clear(e.stack ?? e.message).slice(0,650))})
  page.on('console',m => {if(m.type()==='error' || /event-scripts/.test(m.text())) console.error(clear(m.text()).slice(0,400))})
  await page.goto(url,{waitUntil:'domcontentloaded'})
  const btn = name => page.getByRole('button',{name,exact:true}).first()
  const field = name => page.getByPlaceholder(name,{exact:true})
  const text = label => page.getByText(label,{exact:true}).first()
  await btn('继续').click()
  const panel = page.locator('.es-workbench')
  await text('事件脚本').or(text('更多')).first().waitFor()
  if (!await text('事件脚本').isVisible()) await text('更多').click()
  await text('事件脚本').click()
  await panel.waitFor()
  await btn('创建工作区').click()
  await field('例如：日常助手').fill('会话事件')
  await btn('创建').click()
  await text('会话事件').waitFor()
  if (process.argv.includes('--debug-files')) await debugFiles(panel,btn,field,text)
  else if (process.argv.includes('--hook-images')) await hookImages(panel,btn,field)
  else if (process.argv.includes('--debug-filters')) await debugFilters(panel,btn,field,text)
  else await fullFlow(panel,btn,field,text)
  assert.deepEqual(errors,[])
} catch (error) {
  if (page) {
    console.error(clear(await page.locator('body').innerText({timeout:1500}).catch(()=>'' )).slice(0,700))
    await page.screenshot({path:join(project,'node_modules/ui-error.png')}).catch(()=>{})
  }
  console.error(clear(log).slice(-1300))
  throw error
} finally {
  mock.close()
  await browser?.close()
  if (child && child.exitCode === null && child.signalCode === null) {
    const closed=once(child,'close');child.kill('SIGTERM');await closed
  }
  if (installed) { await plugin('remove','dsh-plugin-event-scripts'); console.log('PASS: profile uninstall') }
  assert.equal(dirname(cwd),root)
  assert.ok(cwd.startsWith(join(root,'event-scripts-browser-')))
  await rm(cwd,{force:true,recursive:true})
}

async function debugFiles(panel,btn,field,text) {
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
      await op('save',{id,path,revision,text:`export default async (event, context) => {context.log.info('hello'); context.log.error('oops'); return event}`})
    }
    await op('enter',{event:{type:'input.enter',mode:'queue',text:'test',sessionId:'demo',timestamp:Date.now(),attachmentCount:0}})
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

async function rpc(action) {
  return page.evaluate(async action => {
    const r = await fetch('/api/dsh-plugin-event-scripts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(action)})
    if (!r.ok) throw Error(await r.text())
    return r.json()
  },action)
}

// Capture the state described in the README, not the default empty form or an all-on list.
async function hookImages(panel,btn,field) {
  const [{id}] = await rpc({op:'list'})
  for (const filename of ['check-input','format-input']) {
    const {catalog} = await rpc({op:'add',id,event:'input.enter',name:filename,filename})
    await rpc({op:'unlink',id,hookId:catalog[0].hooks.at(-1).id})
  }
  await rpc({op:'add',id,event:'prompt.beforeSend',name:'整理提示词',filename:'trim'})
  await rpc({op:'add',id,event:'prompt.afterSend',name:'记录响应',filename:'response'})
  await page.evaluate(() => window.dispatchEvent(new Event('focus')))
  await panel.locator('.es-file-open[title="src/hooks/response.ts"]').waitFor()
  const modal = page.locator('.es-dialog')
  await btn('编辑工作区').click()
  await btn('添加 Hook').click()
  await modal.getByRole('tab',{name:'选择文件'}).click()
  await field('例如：自动整理输入').fill('检查输入')
  await field('搜索脚本').fill('input')
  await modal.getByRole('button',{name:'src/hooks/check-input.ts'}).click()
  await page.mouse.move(0,0)
  await shot('bind-existing',modal)
  await btn('绑定').click()
  await panel.getByRole('tab',{name:'check-input.ts'}).waitFor()

  await btn('编辑工作区').click()
  await btn('搜索和筛选 Hook').click()
  const disable = async name => {
    await modal.getByRole('switch',{name,exact:true}).click()
    await modal.getByRole('switch',{name,exact:true,checked:false}).waitFor()
    await page.mouse.move(0,0)
  }
  await disable('启用 记录响应')
  await shot('hook-switches',modal)
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({colorScheme:'dark'})
  await page.locator('body[data-ds-dark-theme]').waitFor()
  await disable('启用工作区 会话事件')
  await shot('mobile-hook-switches',modal)
}

async function debugFilters(panel,btn,field,text) {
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
    "import type { InputEnterHandler } from 'dsh-event-scripts'",
    "",
    "const handler: InputEnterHandler = async (event, context) => {",
    "  context.log.info('收到回车输入')",
    "  if (event.text.startsWith('/draft ')) {",
    "    context.log.warn('已拦截草稿，未发送')",
    "    context.ui.notify.info('草稿已保留')",
    "    return null",
    "  }",
    "  context.log.info('输入检查通过')",
    "  return event",
    "}",
    "",
    "export default handler",
  ].join('\n'))
  const before = await rpc({op:'add',id,event:'prompt.beforeSend',name:'整理提示词',filename:'trim'})
  const after = await rpc({op:'add',id,event:'prompt.afterSend',name:'记录响应',filename:'response'})
  await save(before.entry,"export default async (event,ctx) => {event.text=event.text.trim(); ctx.log.info('提示词已整理'); return event}")
  await save(after.entry,"export default async (event,ctx) => {ctx.log.info('模型开始响应，第 ' + event.turn + ' 轮')}")
  await rpc({op:'enter',event:{type:'input.enter',mode:'queue',sessionId:'archived-demo',text:'/draft 备忘',timestamp:Date.now(),attachmentCount:0}})
  await text('新会话').click()
  const composer = page.locator('[data-composer-input][contenteditable=true]').first()
  await composer.fill('整理今天的工作计划')
  const submitted = page.waitForRequest(req => req.url().endsWith('/api/dsh-plugin-event-scripts') && req.method()==='POST' && req.postDataJSON().op==='enter')
  await composer.press('Enter')
  const {event} = (await submitted).postDataJSON()
  await text('今日工作计划').waitFor({timeout:15000})
  await rpc({op:'enter',event:{...event,text:'/draft 校对计划'}})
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

async function fullFlow(panel,btn,field,text) {
  await field('搜索工作区').fill('不匹配')
  await text('没有匹配的工作区').waitFor()
  await field('搜索工作区').clear()
  await btn('编辑工作区').click()
  await btn('添加 Hook').click()
  await field('例如：自动整理输入').fill('回车提交')
  await field('clean-input').fill('on-enter')
  assert.equal(await page.getByLabel('文件名',{exact:true}).inputValue(),'on-enter')
  await btn('创建').click()
  const editor = page.locator('.es-source .cm-content')
  await editor.waitFor()
  assert.match(await editor.innerText(),/InputEnterHandler/)
  await editor.click()
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.insertText(`import type { InputEnterHandler } from 'dsh-event-scripts'\n\nconst handler: InputEnterHandler = async (event) => {\n  event.mode = 'queue'\n  return event\n}\n\nexport default handler\n`)
  await btn('关闭 on-enter.ts（未保存）').click()
  await text('文件有未保存的改动').waitFor()
  await btn('继续编辑').click()
  await editor.click()
  await page.keyboard.press('ControlOrMeta+s')
  await text('文件已保存').waitFor()
  const transformed = await page.evaluate(async () => {
    const res = await fetch('/api/dsh-plugin-event-scripts',{method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({op:'enter',event:{type:'input.enter',mode:'steer',sessionId:'demo',text:'A',timestamp:1,attachmentCount:0}})})
    return res.json()
  })
  assert.equal(transformed.text,'A')
  assert.equal(transformed.mode,'queue')
  await field('搜索文件').fill('tsconfig')
  await text('tsconfig.json').click()
  await page.getByRole('tab',{name:'on-enter.ts'}).click()
  await field('搜索文件').clear()
  await btn('编辑工作区').click()
  await btn('添加 Hook').click()
  await field('例如：自动整理输入').fill('发送前处理')
  await btn('监听事件').click()
  const eventSearch = page.getByRole('textbox',{name:'搜索事件'}).or(page.getByRole('searchbox',{name:'搜索事件'})).first()
  await eventSearch.fill('beforeSend')
  await text('提示词发送前 · prompt.beforeSend').waitFor()
  await eventSearch.press('ArrowDown')
  await page.keyboard.press('Enter')
  await btn('监听事件').filter({hasText:'beforeSend'}).waitFor()
  await field('clean-input').fill('before-send')
  await btn('创建').click()
  await page.getByRole('tab',{name:'before-send.ts'}).waitFor()
  const modal = page.locator('.es-dialog')
  const more = name => modal.getByRole('button',{name,exact:true})
  const toggle = name => modal.getByRole('switch',{name,exact:true})
  const closeDialog = () => more('关闭').click()
  await btn('编辑工作区').click()
  await more('重命名工作区').click()
  await modal.getByLabel('工作区名称',{exact:true}).fill('会话事件 v2')
  await more('保存工作区名称').click()
  await modal.getByText('会话事件 v2',{exact:true}).waitFor()
  await more('搜索和筛选 Hook').click()
  await field('搜索 Hook').fill('回车')
  assert.equal(await page.locator('.es-hook').count(),1)
  await field('搜索 Hook').clear()
  await btn('筛选状态').click()
  await text('已启用').click()
  assert.equal(await page.locator('.es-hook').count(),2)
  await toggle('启用 发送前处理').click()
  await page.locator('.es-hook').nth(1).waitFor({state:'hidden'})
  await btn('筛选状态').click()
  await text('全部状态').click()
  const master = '启用工作区 会话事件 v2'
  await toggle(master).click()
  await modal.getByRole('switch',{name:master,checked:false}).waitFor()
  assert.equal(await toggle('启用 发送前处理').isChecked(),false)
  assert.equal(await toggle('启用 回车提交').isChecked(),true)
  await toggle(master).click()
  await modal.getByRole('switch',{name:master,checked:true}).waitFor()
  assert.equal(await toggle('启用 发送前处理').isChecked(),false)
  await toggle('启用 发送前处理').click()
  await modal.getByRole('switch',{name:'启用 发送前处理',checked:true}).waitFor()
  await more('搜索和筛选 Hook').click()
  await more('回车提交 的操作').click()
  await text('移除绑定').click()
  await more('移除绑定').click()
  await more('添加 Hook').click()
  await modal.getByRole('tab',{name:'选择文件'}).click()
  await field('搜索脚本').fill('enter')
  assert.equal(await modal.locator('.es-choice').count(),1)
  await more('src/hooks/on-enter.ts').click()
  assert.equal(await field('例如：自动整理输入').inputValue(),'on-enter')
  await field('例如：自动整理输入').fill('回车提交')
  await more('绑定').click()
  await modal.waitFor({state:'hidden'})
  assert.match(await editor.innerText(),/event.mode = 'queue'/)
  await page.getByRole('tab',{name:'on-enter.ts'}).click()
  if (process.platform === 'darwin') {
    await panel.locator('[data-open-path][data-state="idle"]').waitFor()
    await panel.locator('.es-files [data-open-target="directory"]').waitFor()
  }
  await panel.locator('.es-files [data-window-drag]').waitFor()
  await panel.locator('.es-file-open[title="src/hooks/on-enter.ts"]').click({button:'right'})
  await text('复制相对路径').waitFor()
  for (const label of ['在侧边栏打开','在浮窗中打开','添加到对话','下载','编辑 Hook']) await text(label).waitFor()
  await text('编辑 Hook').click()
  await modal.getByText('编辑 Hook',{exact:true}).waitFor()
  await closeDialog()
  await panel.getByRole('tab',{name:'on-enter.ts'}).press('Shift+F10')
  await text('复制相对路径').waitFor()
  await page.keyboard.press('Escape')
  await panel.getByRole('button',{name:'会话事件 v2 的操作'}).click()
  await text('关闭工作区').waitFor()
  await page.keyboard.press('Escape')
  await shot('workbench',panel)
  assert.equal(await panel.locator('select').count(),0)
  await page.setViewportSize({width:390,height:844})
  await btn('返回文件树').click()
  await btn('返回工作区列表').click()
  await text('会话事件 v2').click()
  await btn('src/utils 的操作').click()
  await text('折叠文件夹').click()
  await panel.locator('.es-file-open[title="src/utils"][aria-expanded=false]').waitFor()
  await page.locator('.es-file').filter({hasText:'on-enter.ts'}).click()
  await editor.waitFor()
  await shot('mobile',panel)
  await page.emulateMedia({colorScheme:'dark'})
  await page.locator('body[data-ds-dark-theme]').waitFor()
  await btn('返回文件树').click()
  await btn('编辑工作区').click()
  await more('搜索和筛选 Hook').click()
  await field('搜索 Hook').fill('beforeSend')
  assert.equal(await page.locator('.es-hook').count(),1)
  await field('搜索 Hook').clear()
  assert.ok(await page.getByRole('dialog').last().evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  await more('添加 Hook').click()
  await modal.getByRole('tab',{name:'选择文件'}).click()
  await text('没有未绑定的 TypeScript 文件').waitFor()
  assert.ok(await modal.locator('.es-dialog-body').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  await more('取消').click()
  await page.emulateMedia({colorScheme:'light'})
  await closeDialog()
  await page.setViewportSize({width:1400,height:880})
  const listSwitch = panel.getByRole('switch',{name:master})
  const saveScript = async value => {
    await editor.click()
    await page.keyboard.press('ControlOrMeta+a')
    await page.keyboard.insertText(value)
    await page.keyboard.press('ControlOrMeta+s')
    await panel.locator('.es-status').getByText('UTF-8').waitFor()
  }
  await listSwitch.click()
  await panel.getByRole('switch',{name:master,checked:false}).waitFor()
  await saveScript('export default 123')
  await listSwitch.click()
  await page.getByText(/编译失败，已停用 Hook.*回车提交/).first().waitFor()
  await btn('编辑工作区').click()
  assert.equal(await toggle('启用 回车提交').isChecked(),false)
  assert.equal(await toggle('启用 发送前处理').isChecked(),true)
  await modal.locator('.es-issue').getByText(/default/).waitFor()
  await closeDialog()
  await saveScript('export default async event => event')
  await btn('编辑工作区').click()
  await toggle('启用 回车提交').click()
  await modal.getByRole('switch',{name:'启用 回车提交',checked:true}).waitFor()
  assert.equal(await modal.locator('.es-issue').count(),0)
  await closeDialog()
  await mock.run(page)
  for (const action of ['在侧边栏打开','在浮窗中打开','添加到对话']) {
    await text('事件脚本').click()
    await panel.locator('.es-file-open[title="src/hooks/on-enter.ts"]').click({button:'right'})
    await text(action).click()
    await panel.waitFor({state:'hidden'})
    if (action === '添加到对话') {
      await page.locator('[data-composer-input]').filter({hasText:'on-enter.ts'}).first().waitFor()
    } else await text('on-enter.ts').waitFor()
    console.log('PASS: file menu',action)
  }
  console.log('PASS: installed DSH Web, desktop and 390px mobile, workspace, hook, file editing, TS execution, search & filtering')
}
