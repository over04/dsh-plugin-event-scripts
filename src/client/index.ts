import { plugin } from '../shared/protocol.js'
import { interceptInput, type Client } from './host.js'
import { bind, React, ui, type Require } from './native.js'
import { Studio } from './studio.js'
import { Workbench } from './workbench.js'
import css from './style.css'

interface ModuleLoaderContract {
  load(module: { id: string; factory: (require: Require) => { apply: (ctx: Client) => void } }): void
}

declare global {
  interface Window { __ModuleLoader__: ModuleLoaderContract }
}

window.__ModuleLoader__.load({
  id: plugin,
  factory(require) {
    bind(require)
    return {
      apply(ctx) {
        ctx.inject(['conversation','sessions'], scope => {
          scope.effect(() => interceptInput(scope), `${plugin}: Enter`)
        })
        ctx.inject(['slots','locale'], scope => {
          const studio = new Studio()
          scope.effect(() => {
            const style = document.createElement('style')
            style.textContent = css
            document.head.append(style)
            return () => { studio.dispose(); style.remove() }
          }, `${plugin}: workbench`)
          scope.slots.inject('main', () => scope.slots.register({name:'main', key:plugin}, () =>
            React.createElement(Workbench, { studio, scope })))
          scope.slots.inject('sidebar.panellist', () => scope.slots.register({
            name:'sidebar.panellist', id:plugin, order:12, label:'事件脚本',
          }, ({size}: { size: number }) => React.createElement(ui.IconCodeOutlineRegular, { size })))
        })
      },
    }
  },
})
