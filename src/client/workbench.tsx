import { React, ui, Search, FileAction } from './native.js'
import { useFileRows, type MenuProps } from './file-menu.js'
import { Editor } from './editor.js'
import { DebugPanel } from './debug.js'
import { Dialogs, WorkspaceSwitch } from './dialogs.js'
import { pref, type Project, type Studio } from './studio.js'
import type { PanelScope } from './host.js'

function Projects({studio,menu}: {studio: Studio; menu:MenuProps}) {
  const row = useFileRows(menu)
  const filtered = studio.catalog.filter(w => w.name.toLowerCase().includes(studio.query.trim().toLowerCase()))
  return <section className="es-projects" aria-label="工作区">
    <div className="es-head" data-window-drag><strong>工作区</strong>
      <ui.Button className="es-icon" variant="ghost" size="sm" title="创建工作区" aria-label="创建工作区" onClick={() => studio.settings('new')}>
        <ui.IconPlusOutlineRegular size={17}/></ui.Button></div>
    <Search label="搜索工作区" value={studio.query} onChange={v => { studio.query=v; studio.publish() }}/>
    <div className="es-scroll">{filtered.map(w => {
      const {trigger, more} = row({id:w.id, path:'', directory:true}, w.name)
      return <div key={w.id} className="es-project" data-selected={w.id === studio.current} data-enabled={w.enabled} {...trigger}>
        <button type="button" className="es-project-open" title={w.name} aria-current={w.id === studio.current} onClick={() => studio.choose(w.id)}>
          {w.hooks.some(h => h.error) ? <ui.IconWarningTriangleOutlineRegular size={16} className="es-danger"/> : <ui.IconCodeOutlineRegular size={16}/>}
          <span>{w.name}</span></button>
        <WorkspaceSwitch studio={studio} ws={w}/>
        {more ?? <ui.Button type="button" className="es-icon" size="sm" variant="ghost" aria-label={`${w.name} 的操作`} onClick={() => studio.settings(w.id)}>
          <ui.IconSettingsOutlineRegular size={16}/></ui.Button>}
      </div>
    })}
      {!filtered.length && !studio.loading && <div className="es-note">{studio.catalog.length ? '没有匹配的工作区' : '暂无工作区'}</div>}
    </div>
  </section>
}

function Files({studio, project, scope, menu}: {studio: Studio; project?: Project; scope: PanelScope; menu: MenuProps}) {
  const row = useFileRows(menu)
  const list = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    const node = list.current
    if (!node || !project) return
    node.scrollTop = project.scroll
    return () => { project.scroll = node.scrollTop }
  }, [project])
  const term = project?.query.trim().toLowerCase()
  const root = project && row({id:studio.current,path:'',directory:true},'文件根目录')
  const items = project?.files.filter(item => term ? !item.directory && item.path.toLowerCase().includes(term) :
    !item.path.split('/').slice(0,-1).some((_, i, names) => project.closed.has(names.slice(0,i+1).join('/')))) ?? []
  return <section className="es-files" aria-label="文件资源管理器">
    <div className="es-head" data-window-drag>
      <button className="es-back" aria-label="返回工作区列表" onClick={() => {studio.pane='projects'; studio.publish()}}><ui.IconChevronLeftOutlineRegular size={18}/></button>
      <strong>文件</strong>
      {project && <>
        {root?.more}
        {studio.workspace && <FileAction scope={scope} directory path={studio.workspace.root}/>}
        <ui.Button variant="ghost" size="sm" className="es-icon" title="编辑工作区" aria-label="编辑工作区" onClick={() => studio.settings(studio.current)}>
          <ui.IconSettingsOutlineRegular size={16}/></ui.Button>
        <ui.Button variant="ghost" size="sm" className="es-icon" title="刷新文件树" aria-label="刷新文件树" disabled={project.loading} onClick={() => void studio.refresh()}>
          <ui.IconRefreshOutlineRegular size={16}/></ui.Button>
      </>}
    </div>
    {project && <Search label="搜索文件" value={project.query} onChange={v => { project.query=v; studio.publish() }}/>}
    <div className="es-scroll" ref={list} {...root?.trigger}>
      {project && items.map(({path,directory}) => {
        const parts = path.split('/')
        const open = !project.closed.has(path)
        const Icon = open ? ui.IconChevronDownOutlineRegular : ui.IconChevronRightOutlineRegular
        const { trigger, more } = row({ id:studio.current, path, directory })
        const indent = term ? 8 : (directory ? 4 : 20) + (parts.length-1)*14
        const cut = studio.clipboard?.kind === 'move' && studio.clipboard.id === studio.current && studio.clipboard.path === path
        return <div key={path} className="es-file" data-cut={cut} data-selected={path === project.active?.path} {...trigger}>
          <button type="button" className="es-file-open" style={{paddingInlineStart:`min(${indent}px, 40%)`}}
            onClick={() => studio.activate(path,directory)} aria-expanded={directory ? open : undefined} title={path}>
            {directory ? <><Icon size={12}/><ui.FileTypeIcon kind="folder" size={15}/></> : <ui.FileTypeIcon path={path} size={16}/>}
            <span>{term ? path : parts.at(-1)}</span>
          </button>
          {more}
        </div>
      })}
      {project && !items.length && <div className="es-note">{project.loading ? '正在载入…' : '没有匹配的文件'}</div>}
    </div>
  </section>
}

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
    const regain = () => void studio.load()
    window.addEventListener('focus', regain)
    window.addEventListener('es:hook-disabled', regain)
    return () => { window.removeEventListener('focus', regain); window.removeEventListener('es:hook-disabled', regain) }
  }, [studio])
  const notice = studio.notice
  return <div className="es-workbench" onKeyDownCapture={e => {
    const active = studio.project?.active
    if (!studio.debug && active && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
      e.preventDefault(); e.stopPropagation(); void studio.save(active)
    }
  }}>
    <nav className="es-nav" aria-label="事件脚本" data-window-drag>
      <button type="button" aria-pressed={!studio.debug} onClick={() => {studio.debug=false; studio.publish()}}>
        <ui.IconCodeOutlineRegular size={16}/>工作台</button>
      <button type="button" aria-pressed={studio.debug} onClick={() => studio.showDebug()}>
        <ui.IconTerminalOutlineRegular size={16}/>调试</button>
    </nav>
    {studio.debug ? <DebugPanel studio={studio}/> : <div className="es-grid" data-pane={studio.pane}>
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
