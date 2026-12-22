import { type PanelScope } from '../platform/host.js'
import { observable, openEntry } from '../platform/native.js'
import type { Action } from '../platform/menus.js'

export async function external(scope:PanelScope, path:string, directory:boolean, signal:AbortSignal) {
  const actions:Action[] = []
  const files = openEntry(scope,false)?.inject?.()
  const { loadDesktop, openPath, report, hooks, applications } = files ?? {}
  const desktop = hooks && typeof hooks === 'object' && 'openInAppDesktop' in hooks && hooks.openInAppDesktop
  if (observable(desktop) && typeof loadDesktop === 'function' && typeof openPath === 'function' && typeof report === 'function') {
    if (desktop.getSnapshot() === null) await loadDesktop()
    if (desktop.getSnapshot() === true && !signal.aborted) {
      const open = async (op:'open'|'reveal', app?:string) => { report(await openPath(path, op, app)) }
      actions.push({ id:'reveal', label:revealLabel(), icon:{key:'open-in-app.reveal'}, run:() => open('reveal') })
      if (!directory) {
        let apps: unknown
        try { if (typeof applications === 'function') apps = await applications(path,signal) }
        catch { signal.throwIfAborted() }
        let preferred: Action | undefined
        const children:Action[] = []
        if (Array.isArray(apps)) for (const app of apps) {
          if (typeof app?.id !== 'string' || typeof app.name !== 'string') continue
          const action:Action = { id:app.id, label:app.name, icon:{key:'open-in-app.application',src:app.icon ?? undefined}, run:() => open('open',app.id) }
          if (app.default) preferred = action
          children.push(action)
        }
        actions.push(preferred ? { ...preferred, id:'open', label:`用 ${preferred.label} 打开` } :
          { id:'open', label:'使用默认应用打开', icon:{key:'open-in-app.application'}, run:() => open('open') })
        if (children.length) actions.push({ id:'apps', label:'打开方式', icon:{key:'open-in-app.application'}, children })
      }
    }
  }
  if (!directory) return actions
  const entry = openEntry(scope,true)
  const face = entry?.inject?.()
  const source = face?.hooks && typeof face.hooks === 'object' && 'openInAppApps' in face.hooks && face.hooks.openInAppApps
  const apps = observable(source) && source.getSnapshot()
  const { launch, report: announce, iconUrl } = face ?? {}
  if (entry?.locale && Array.isArray(apps) && typeof launch === 'function' && typeof announce === 'function') {
    const t = scope.locale.bind(entry.locale)
    const children = apps.filter((id):id is string => typeof id === 'string').map(id => ({
      id, label:t(`app.${id}`), icon:{key:'open-in-app.application',src:typeof iconUrl === 'function' ? iconUrl(id) : undefined},
      run:async () => { announce(await launch(id,path)) },
    }))
    if (children.length) actions.push({ id:'apps', label:'在应用中打开', icon:{key:'open-in-app.application'}, children })
  }
  return actions
}

export const revealLabel = () => document.documentElement.dataset.platform === 'darwin' ? '在 Finder 中显示' : '在文件管理器中显示'
