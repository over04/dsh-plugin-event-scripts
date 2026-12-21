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
const mock = await fixture()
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
  await field('搜索工作区').fill('不匹配')
  await text('没有匹配的工作区').waitFor()
  await field('搜索工作区').clear()
  await btn('编辑工作区').click()
  await btn('添加 Hook').click()
  await field('例如：自动整理输入').fill('回车提交')
  await field('clean-input').fill('on-enter')
  await text('src/hooks/on-enter.ts').waitFor()
  await shot('new-hook',page.locator('.es-modal'))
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
  await btn('编辑工作区').click()
  await field('搜索 Hook').fill('回车')
  assert.equal(await page.locator('.es-hook').count(),1)
  await field('搜索 Hook').clear()
  await btn('筛选状态').click()
  await text('已启用').click()
  assert.equal(await page.locator('.es-hook').count(),2)
  await page.getByRole('switch').last().click()
  await page.locator('.es-hook').nth(1).waitFor({state:'hidden'})
  await btn('筛选状态').click()
  await text('全部状态').click()
  await page.getByRole('switch').last().click()
  await page.getByRole('switch',{checked:true}).nth(1).waitFor()
  await shot('manage',page.getByRole('dialog').last())
  await btn('保存').click()
  await page.getByRole('tab',{name:'on-enter.ts'}).click()
  if (process.platform === 'darwin') {
    await panel.locator('[data-open-path][data-state="idle"]').waitFor()
    await panel.locator('.es-files [data-open-target="directory"]').waitFor()
  }
  await panel.locator('.es-files [data-window-drag]').waitFor()
  await panel.locator('.es-file-open[title="src/hooks/on-enter.ts"]').click({button:'right'})
  await text('复制相对路径').waitFor()
  await page.keyboard.press('Escape')
  await shot('workbench',panel)
  assert.equal(await panel.locator('select').count(),0)
  await page.setViewportSize({width:390,height:844})
  await btn('返回文件树').click()
  await btn('返回工作区列表').click()
  await text('会话事件').click()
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
  await field('搜索 Hook').fill('beforeSend')
  assert.equal(await page.locator('.es-hook').count(),1)
  await field('搜索 Hook').clear()
  assert.ok(await page.getByRole('dialog').last().evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  await shot('mobile-hooks')
  await page.emulateMedia({colorScheme:'light'})
  await btn('保存').click()
  await page.setViewportSize({width:1400,height:880})
  await mock.run(page)
  assert.deepEqual(errors,[])
  console.log('PASS: installed DSH Web, desktop and 390px mobile, workspace, hook, file editing, TS execution, search & filtering')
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
