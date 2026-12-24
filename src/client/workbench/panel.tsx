import { Toolbox } from '../toolbox/index.js'
import { React, ui } from '../platform/native.js'
import { Editor } from '../editor/editor.js'
import { DebugPanel } from '../debug/panel.js'
import { endpointUrl, type PanelScope } from '../platform/host.js'
import type { Studio } from '../state/studio.js'
import { pref } from '../state/project.js'
import { Dialogs } from '../dialogs/index.js'
import type { MenuProps } from '../menus/types.js'
import { Projects, Files } from './navigator.js'

function Divider({name, label, initial}: {name: string; label: string; initial: number}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const start = React.useRef({x:0, width:initial})
  const resize = (n: number) => {
    const width = Math.max(150, Math.min(380, n))
    ref.current?.parentElement?.style.setProperty(`--${name}`, `${width}px`)
    return width
  }
  React.useLayoutEffect(() => { resize(Number(pref(name)) || initial) }, [name, initial])
  return <div ref={ref} className="es-divider" data-window-drag-exclude role="separator" aria-orientation="vertical" aria-label={label} tabIndex={0}
    onKeyDown={e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const width = e.currentTarget.previousElementSibling?.clientWidth ?? initial
        pref(name, String(resize(width + (e.key === 'ArrowRight' ? 12 : -12))))
      }
    }}
    onPointerDown={e => {
      e.currentTarget.setPointerCapture(e.pointerId)
      start.current = {x:e.clientX, width:e.currentTarget.previousElementSibling?.clientWidth ?? initial}
    }} onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) resize(start.current.width + e.clientX-start.current.x) }}
    onPointerUp={e => pref(name, String(e.currentTarget.previousElementSibling?.clientWidth ?? initial))}
    onDoubleClick={() => pref(name,String(resize(initial)))}/>
}

export function Workbench({studio, scope, menu}: {studio: Studio; scope: PanelScope; menu: MenuProps}) {
  React.useSyncExternalStore(studio.subscribe, studio.snapshot)
  React.useEffect(() => {
    void studio.load()
    const url=endpointUrl();url.searchParams.set('stream','changes')
    const events=new EventSource(url)
    events.onmessage=()=>void studio.load()
    const visible=()=>{if(!document.hidden)void studio.load()}
    document.addEventListener('visibilitychange',visible)
    const regain = () => void studio.load()
    const updateCatalog = () => void studio.load(true)
    window.addEventListener('focus', regain)
    window.addEventListener('es:hook-disabled', updateCatalog)
    return () => { events.close();document.removeEventListener('visibilitychange',visible);window.removeEventListener('focus', regain); window.removeEventListener('es:hook-disabled', updateCatalog) }
  }, [studio])
  const notice = studio.notice
  return <div className="es-workbench" onKeyDownCapture={e => {
    const active = studio.project?.active
    if (!studio.debug && !studio.tool && active && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
      e.preventDefault(); e.stopPropagation(); void studio.tabs.save(active)
    }
  }}>
    <nav className="es-nav" aria-label="事件脚本" data-window-drag>
      <button type="button" aria-pressed={!studio.debug&&!studio.tool} onClick={() => {studio.debug=false;studio.closeTool();void studio.load()}}>
        <ui.IconCodeOutlineRegular size={16}/>工作台</button>
      <button type="button" aria-pressed={studio.debug} onClick={() => studio.showDebug()}>
        <ui.IconTerminalOutlineRegular size={16}/>调试</button>
      <button type="button" aria-pressed={!!studio.tool} onClick={()=>studio.openTool(studio.workspace?'检查':'管理')}>工具箱</button>
      {!studio.tool&&!studio.debug&&studio.workspace&&<><button type="button" onClick={()=>studio.openTool('检查')}>检查</button><button type="button" onClick={()=>studio.openTool('试运行')}>试运行</button></>}
      {!studio.debug && studio.workspace && studio.openDirectory && <button type="button" className="es-open-dsh"
        title={`在 DSH 中打开「${studio.workspace.name}」`} disabled={studio.opening} onClick={()=>void studio.openInDSH(studio.current)}>
        <ui.IconFolderOpenOutlineRegular size={16}/>{studio.opening?'正在打开…':'在 DSH 中打开'}</button>}
    </nav>
    {studio.tool?<Toolbox studio={studio}/>:studio.debug ? <DebugPanel studio={studio}/> : <div className="es-grid" data-pane={studio.pane}>
      <Projects studio={studio} menu={menu}/>
      <Divider name="es-project-width" label="调整工作区列表宽度" initial={190}/>
      <Files studio={studio} project={studio.project} scope={scope} menu={menu}/>
      <Divider name="es-tree-width" label="调整文件树宽度" initial={224}/>
      <Editor studio={studio} scope={scope} menu={menu}/>
    </div>}
    <Dialogs studio={studio}/>
    {notice && <ui.Toast key={notice.text} text={notice.text} holdMs={notice.success ? 1400 : 5000}
      icon={<span className="es-toast-icon" data-level={notice.success ? 'success' : 'error'}>{notice.success ? <ui.IconCheckCircleOutlineRegular/> : <ui.IconWarningTriangleOutlineRegular/>}</span>}
      onDone={() => { if (studio.notice === notice) { studio.notice=undefined; studio.publish() } }}/>}
  </div>
}
