export async function checkMenus({ page, text, panel }) {
  const composer = page.locator('[data-composer-input][contenteditable=true]').first()
  for (const action of ['在侧边栏打开','在浮窗中打开','添加到对话']) {
    if (action === '添加到对话') await composer.fill('保留这段草稿')
    await text('事件脚本').click()
    await panel.locator('.es-file-open[title="src/hooks/on-enter.ts"]').click({button:'right'})
    await text(action).click()
    await panel.waitFor({state:'hidden'})
    if (action === '添加到对话') {
      await composer.filter({hasText:'on-enter.ts'}).filter({hasText:'保留这段草稿'}).waitFor()
    } else await text('on-enter.ts').waitFor()
    console.log('PASS: file menu',action)
  }
}
