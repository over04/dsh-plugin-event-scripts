import { plugin } from '../shared/protocol.js'
import { interceptInput, type Client } from './platform/host.js'
import { bind, observable, React, ui, type Require } from './platform/native.js'
import { Studio } from './state/studio.js'
import { registerFileMenus } from './menus/register.js'
import type { MenuProps } from './menus/types.js'
import { Workbench } from './workbench/panel.js'
import { ScriptNotices } from './platform/notices.js'
import css from './styles/index.js'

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
        ctx.inject(['slots','sessions'], scope => {
          scope.slots.inject('shell.overlay', () => scope.slots.register({ name:'shell.overlay', id:`${plugin}.notices` },
            () => React.createElement(ScriptNotices, { sessions:scope.sessions })))
        })
        ctx.inject(['slots','locale'], scope => {
          const studio = new Studio()
          scope.effect(() => {
            const style = document.createElement('style')
            style.textContent = css
            document.head.append(style)
            return () => { studio.dispose(); style.remove() }
          }, `${plugin}: workbench`)
          scope.inject(['contextMenus'], menus => registerFileMenus(menus, scope, studio))
          scope.inject(['workspaces','uiWorkspace'],host=>host.effect(()=>{
            studio.openDirectory=async path=>{
              const {workspaceId}=await host.workspaces.create({path})
              if (!studio.signal.aborted) await host.uiWorkspace.openWorkspace(workspaceId)
            }
            studio.publish()
            return ()=>{studio.openDirectory=undefined;studio.publish()}
          },`${plugin}: open script workspace`))
          scope.inject(['sessions','workspaces'], host => host.effect(() => {
            const sessions = host.sessions.list, workspaces = host.workspaces.list
            if (observable(sessions) && observable(workspaces)) {
              studio.directory = {sessions,workspaces}
              studio.publish()
            }
            return () => { studio.directory = undefined; studio.publish() }
          }, `${plugin}: debug directory`))
          scope.slots.inject('main', () => scope.slots.register({name:'main', key:plugin}, (menu:MenuProps) =>
            React.createElement(Workbench, { studio, scope, menu })))
          scope.slots.inject('sidebar.panellist', () => scope.slots.register({
            name:'sidebar.panellist', id:plugin, order:12, label:'事件脚本',
          }, ({size}: { size: number }) => React.createElement(ui.IconCodeOutlineRegular, { size })))
        })
      },
    }
  },
})
