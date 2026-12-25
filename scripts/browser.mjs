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
import manifest from '../package.json' with { type: 'json' }
import { fixture } from '../tests/browser/fixtures/model.mjs'
import { run } from '../tests/browser/run.mjs'

const project = resolve(import.meta.dirname,'..')
const root = await realpath(tmpdir())
const cwd = await mkdtemp(join(root, 'event-scripts-browser-'))
const runtime = process.env.DSH_WEB_CLI || process.env.DSH_CLI || join(homedir(), '.dsh-plugin-tools', 'runtimes', 'cli',
  `${process.platform}-${process.arch}-node${process.versions.node}`, manifest.dshTest.webVersions.at(-1),
  'node_modules/@deepseek-ai/dsh/lib/bin.js')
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
  browser = await chromium.launch(process.env.BROWSER_EXECUTABLE
    ? {executablePath:resolve(process.env.BROWSER_EXECUTABLE), headless:true}
    : {channel:process.env.DSH_BROWSER || 'chrome', headless:true})
  page = await browser.newPage({locale:'zh-CN',viewport:{width:1400,height:880}})
  page.setDefaultTimeout(6000)
  const errors = []
  page.on('pageerror',e => {errors.push(clear(e.message)); console.error(clear(e.stack ?? e.message).slice(0,650))})
  page.on('console',m => {if(m.type()==='error' || /event-scripts/.test(m.text())) console.error(clear(m.text()).slice(0,400))})
  await page.goto(url,{waitUntil:'domcontentloaded'})
  const skill=async (...args)=>{
    const cli=join(project,'skills/event-scripts/scripts/event-scripts.mjs')
    const {stdout}=await promisify(execFile)(process.execPath,[cli,...args],{cwd,env,timeout:35000})
    return JSON.parse(stdout)
  }
  await run(page, shot, mock,skill)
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
    const closed=once(child,'close')
    child.kill('SIGTERM')
    const stop=setTimeout(()=>{if(child.exitCode===null && child.signalCode===null) child.kill('SIGKILL')},8000)
    try {await closed} finally {clearTimeout(stop)}
  }
  if (installed) { await plugin('remove','dsh-plugin-event-scripts'); console.log('PASS: profile uninstall') }
  assert.equal(dirname(cwd),root)
  assert.ok(cwd.startsWith(join(root,'event-scripts-browser-')))
  await rm(cwd,{force:true,recursive:true})
}
