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

export async function run(page, shot, model) {
  const view = await workspace(page, shot)
  if (process.argv.includes('--debug-files')) return debugFiles(view)
  if (process.argv.includes('--hook-images')) return hookImages(view)
  if (process.argv.includes('--debug-filters')) return debugFilters(view)
  await createScripts(view)
  await checkBindings(view)
  await checkLayout(view)
  await checkRecovery(view)
  await checkDelivery(view, model)
  await checkMenus(view)
  console.log('PASS: installed DSH Web, desktop and 390px mobile, workspace, hook, file editing, TS execution, search & filtering')
}
