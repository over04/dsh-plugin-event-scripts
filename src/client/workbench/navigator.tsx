import { React, ui, Search, FileAction } from '../platform/native.js'
import type { PanelScope } from '../platform/host.js'
import type { Studio } from '../state/studio.js'
import { type Project } from '../state/project.js'
import { WorkspaceSwitch } from '../dialogs/workspace-info.js'
import { useFileRows } from '../menus/rows.js'
import type { MenuProps } from '../menus/types.js'

export function Projects({studio,menu}: {studio: Studio; menu:MenuProps}) {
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

export function Files({studio, project, scope, menu}: {studio: Studio; project?: Project; scope: PanelScope; menu: MenuProps}) {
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
        <ui.Button variant="ghost" size="sm" className="es-icon" title="刷新文件树" aria-label="刷新文件树" disabled={project.loading} onClick={() => void studio.tabs.refresh()}>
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
        const cut = studio.files.clipboard?.kind === 'move' && studio.files.clipboard.id === studio.current && studio.files.clipboard.path === path
        return <div key={path} className="es-file" data-cut={cut} data-selected={path === project.active?.path} {...trigger}>
          <button type="button" className="es-file-open" style={{paddingInlineStart:`min(${indent}px, 40%)`}}
            onClick={() => studio.tabs.activate(path,directory)} aria-expanded={directory ? open : undefined} title={path}>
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
