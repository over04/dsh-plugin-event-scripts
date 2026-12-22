export async function checkMenus({ page, text, panel }) {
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
}
