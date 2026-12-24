import {studioFlow} from './scenarios/studio.mjs'
import { checkDelivery } from './scenarios/delivery.mjs'
import { debugFiles } from './scenarios/files.mjs'
import { hookImages } from './scenarios/capture.mjs'
import { debugFilters } from './scenarios/filters.mjs'
import { createScripts } from './scenarios/editor.mjs'
import { checkBindings } from './scenarios/bindings.mjs'
import { checkLayout } from './scenarios/layout.mjs'
import { checkRecovery } from './scenarios/recovery.mjs'
import { checkMenus } from './scenarios/menus.mjs'
import { workspace } from './fixtures/page.mjs'

export async function run(page, shot, model,skill) {
  const view = await workspace(page, shot)
  if(process.argv.includes('--studio')&&!process.argv.includes('--layout'))return studioFlow(view,skill)
  if (process.argv.includes('--debug-files')) return debugFiles(view)
  if (process.argv.includes('--hook-images')) return hookImages(view)
  if (process.argv.includes('--debug-filters')) return debugFilters(view)
  await createScripts(view)
  await checkBindings(view)
  await checkLayout(view)
  if(process.argv.includes('--layout')){
    console.log('PASS: workbench and mobile layout')
    if(process.argv.includes('--studio'))await studioFlow(view,skill)
    return
  }
  await checkRecovery(view)
  await checkDelivery(view, model)
  await checkMenus(view)
  await view.text('事件脚本').click()
  await view.btn('在 DSH 中打开').click()
  await view.panel.waitFor({state:'hidden'})
  await page.locator('[data-composer-input][contenteditable=true]').first().waitFor()
  console.log('PASS: installed DSH Web, desktop and 390px mobile, workspace, hook, file editing, TS execution, search & filtering')
}
