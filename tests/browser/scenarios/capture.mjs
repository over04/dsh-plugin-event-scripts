export async function hookImages({ page, shot, btn, field, panel, modal, rpc }) {
  const [{id}] = await rpc({op:'list'})
  for (const filename of ['check-input','format-input']) {
    const {catalog} = await rpc({op:'add',id,event:'input.enter',name:filename,filename})
    await rpc({op:'unlink',id,hookId:catalog[0].hooks.at(-1).id})
  }
  await rpc({op:'add',id,event:'prompt.beforeSend',name:'整理提示词',filename:'trim'})
  await rpc({op:'add',id,event:'prompt.afterSend',name:'记录响应',filename:'response'})
  await page.evaluate(() => window.dispatchEvent(new Event('focus')))
  await panel.locator('.es-file-open[title="src/hooks/response.ts"]').waitFor()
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
  await modal.getByRole('switch',{name:'启用工作区 会话事件'}).click()
  await modal.getByRole('switch',{name:'启用工作区 会话事件',checked:true}).waitFor()
  await disable('启用 记录响应')
  await shot('hook-switches',modal)
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({colorScheme:'dark'})
  await page.locator('body[data-ds-dark-theme]').waitFor()
  await disable('启用工作区 会话事件')
  await shot('mobile-hook-switches',modal)
}
