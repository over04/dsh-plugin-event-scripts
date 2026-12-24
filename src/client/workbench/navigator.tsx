import { React, ui, Search, FileAction, Picker } from '../platform/native.js'
import type { PanelScope } from '../platform/host.js'
import type { Studio } from '../state/studio.js'
import { type Project } from '../state/project.js'
import {manage} from '../toolbox/common.js'
import {cleared} from '../../shared/protocol.js'
import { WorkspaceSwitch } from '../dialogs/workspace-info.js'
import { useFileRows } from '../menus/rows.js'
import type { MenuProps } from '../menus/types.js'

export function Projects({studio,menu}: {studio: Studio; menu:MenuProps}) {
  const row = useFileRows(menu)
  const [mode,filter]=React.useState('全部')
  const filtered = studio.catalog.filter(w => [w.name,w.labels?.group,...w.labels?.tags??[]].join(' ').toLowerCase().includes(studio.query.trim().toLowerCase()))
    .filter(w=>mode==='收藏'?w.labels?.favorite:mode==='运行中'?w.enabled:mode==='已关闭'?!w.enabled:mode==='异常'?w.hooks.some(h=>h.error):true)
  if(mode==='最近编辑')filtered.sort((a,b)=>(b.edited??0)-(a.edited??0))
  if(mode==='最近触发')filtered.sort((a,b)=>(b.triggered??0)-(a.triggered??0))
  const drag=React.useRef('')
  return <section className="es-projects" aria-label="工作区">
    <div className="es-head" data-window-drag><strong>工作区</strong>
      <ui.Button className="es-icon" variant="ghost" size="sm" title="刷新工作区和脚本" aria-label="刷新工作区和脚本" disabled={studio.refreshing} onClick={()=>void studio.load(false,true)}>
        <ui.IconRefreshOutlineRegular size={16}/></ui.Button>
      <ui.Button className="es-icon" variant="ghost" size="sm" title="创建工作区" aria-label="创建工作区" onClick={() => studio.settings('new')}>
        <ui.IconPlusOutlineRegular size={17}/></ui.Button></div>
    <Search label="搜索工作区" value={studio.query} onChange={v => { studio.query=v; studio.publish() }}/>
    <div className="es-workspace-filter"><Picker label="按状态筛选工作区" value={mode} options={['全部','收藏','运行中','已关闭','异常','最近编辑','最近触发'].map(id=>({id,label:id}))} onChoose={v=>{filter(v);if(v.startsWith('最近'))void studio.load(true)}}/></div>
    <div className="es-scroll">{filtered.map(w => {
      const {trigger, more} = row({id:w.id, path:'', directory:true}, w.name)
      const state=w.pending?'待'+w.pending:w.hooks.some(h=>h.error)?(w.enabled?'部分异常':'检查失败'):w.stale?(w.enabled?'旧版本运行中':'已修改'):w.enabled?'运行中':w.reason?'已修改':w.verified?'待开启':'已关闭'
      return <div key={w.id} draggable={!mode.startsWith('最近')} onDragStart={()=>{drag.current=w.id}} onDragEnd={()=>{drag.current=''}} onDragOver={e=>{if(drag.current)e.preventDefault()}} onDrop={e=>{
        e.preventDefault();const from=studio.catalog.find(x=>x.id===drag.current);if(!from?.revision||from===w)return
        void manage({action:'move',id:from.id,expected:from.revision,to:studio.catalog.indexOf(w)},cleared,studio.signal).then(()=>studio.load()).catch(studio.fail)
      }} className="es-project" data-selected={w.id === studio.current} data-enabled={w.enabled} {...trigger}>
        <button type="button" className="es-project-open" title={w.name} aria-current={w.id === studio.current} onClick={() => studio.choose(w.id)}>
          {w.hooks.some(h => h.error) ? <ui.IconWarningTriangleOutlineRegular size={16} className="es-danger"/> : <ui.IconCodeOutlineRegular size={16}/>}
          <span className="es-ws-name"><span style={{color:w.labels?.color}}>{w.name}</span><small title={w.reason}>{w.labels?.favorite?'★ ':''}{w.labels?.icon}{w.labels?.group} {state}</small></span></button>
        {w.pending&&<button className="es-review" title={'待确认'+w.pending} onClick={()=>studio.openTool(w.pending==='删除'?'管理':'检查',w.id)}>审阅</button>}
        <WorkspaceSwitch studio={studio} ws={w}/>
        {more}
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
        <ui.Button variant="ghost" size="sm" className="es-icon" title="刷新文件树" aria-label="刷新文件树" disabled={project.loading} onClick={() => void studio.load(false,true)}>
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
