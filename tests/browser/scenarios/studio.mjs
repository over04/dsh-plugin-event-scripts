import assert from 'node:assert/strict'

export async function studioFlow({page,btn,text,panel,editor},skill){
  const command=(op,...extra)=>skill('--action',op,'--workspace','Agent 新建',...extra)
  await command('create');await text('Agent 新建').click()
  await command('add','--hook','缓存检查','--event','usage.requestRecorded','--file','watch','--template','cache')
  await text('watch.ts').click();await editor.waitFor()
  await editor.click();await page.keyboard.press('ControlOrMeta+a');await page.keyboard.insertText('draft')
  const f=await command('read','--file','src/hooks/watch.ts')
  await command('save','--file',f.path,'--revision',f.revision,'--text',f.text+'\n// external')
  await btn('刷新工作区和脚本').click();await btn('保留副本').waitFor();assert.equal((await editor.innerText()).trim(),'draft')
  await btn('关闭 watch.ts（未保存）').click();await btn('放弃改动').click()
  await btn('试运行').click();await btn('缓存告警边界序列').click();await btn('完整验收').click()
  await page.getByText(/验收通过 · 版本/).waitFor({timeout:30000})
  await btn('配置').click();await page.getByText('最低缓存命中率',{exact:false}).first().waitFor()
  await page.setViewportSize({width:390,height:844})
  await btn('管理').click();await btn('删除工作区').click();await btn('移入回收站').click()
  await btn('工具箱').click();await btn('回收站').click();await btn('恢复').click()
  await btn('返回工作区列表').click();await text('Agent 新建').waitFor()
  assert.equal(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1),true)
  console.log('PASS: live CLI changes, draft, full verification, config, deletion and recovery at 390px')
}
