import assert from 'node:assert/strict'

export async function checkRecovery({ page, btn, panel, modal, toggle, closeDialog, editor }) {
  const master = '启用工作区 会话事件已改名'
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
}
