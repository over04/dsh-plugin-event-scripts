export async function workspace(page, shot) {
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
  const modal = page.locator('.es-dialog')
  const more = name => modal.getByRole('button',{name,exact:true})
  const toggle = name => modal.getByRole('switch',{name,exact:true})
  const closeDialog = () => more('关闭').click()
  const editor = page.locator('.es-source .cm-content')
  async function rpc(action) {
    return page.evaluate(async action => {
      const r = await fetch('/api/dsh-plugin-event-scripts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(action)})
      if (!r.ok) throw Error(await r.text())
      return r.json()
    },action)
  }
  return { page, shot, btn, field, text, panel, modal, more, toggle, closeDialog, editor, rpc }
}
