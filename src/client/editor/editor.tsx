import { linter,lintGutter } from '@codemirror/lint'
import { manage,download } from '../toolbox/common.js'
import { assistance } from '../../shared/studio.js'
import { basicSetup } from 'codemirror'
import { Compartment, EditorState } from '@codemirror/state'
import { EditorView, keymap,hoverTooltip } from '@codemirror/view'
import { indentWithTab } from '@codemirror/commands'
import { javascript, javascriptLanguage } from '@codemirror/lang-javascript'
import type { CompletionContext } from '@codemirror/autocomplete'
import { json } from '@codemirror/lang-json'
import { syntaxHighlighting } from '@codemirror/language'
import { oneDarkHighlightStyle } from '@codemirror/theme-one-dark'
import { FileAction, React, ui } from '../platform/native.js'
import type { PanelScope } from '../platform/host.js'
import type { Studio } from '../state/studio.js'
import type { Tab } from '../state/project.js'
import { useFileRows } from '../menus/rows.js'
import type { MenuProps } from '../menus/types.js'
import { completeContext, completeEvent } from './complete.js'

const theme = new Compartment()
// Keep One Dark syntax colors, but let DSH own the editor and gutter surfaces.
const dark = [EditorView.theme({}, { dark:true }), syntaxHighlighting(oneDarkHighlightStyle)]
const palette = () => document.body.hasAttribute('data-ds-dark-theme') ? dark : []
const baseName = (path: string) => path.split('/').at(-1)

function languageTools(studio:Studio,tab:Tab){
  if(!/\.m?ts$/.test(tab.path))return []
  const query=async(view:EditorView,method:'lint'|'info'|'format',position=0)=>{
    const doc=view.state.doc,id=studio.current
    if(studio.project?.active!==tab||!id||doc.length>1048576)return
    const response=await manage({action:'assist',method,id,path:tab.path,text:doc.toString(),position},assistance,studio.signal)
    if(view.state.doc===doc&&studio.current===id&&studio.project?.active===tab)return response
  }
  const jump=async(view:EditorView)=>{
    const found=(await query(view,'info',view.state.selection.main.head))?.target
    if(!found){studio.notify('没有可打开的本地定义');return}
    if(found.path===tab.path)view.dispatch({selection:{anchor:found.offset},scrollIntoView:true})
    else{studio.jump=found;await studio.tabs.open(found.path)}
  }
  return [lintGutter(),linter(async view=>{
    try{
      const result=await query(view,'lint')
      return result?.issues?.map(i=>({from:i.from,to:i.to,severity:i.warning?'warning' as const:'error' as const,message:i.message,
        actions:i.fixes.map(f=>({name:f.name,apply:(v:EditorView)=>{if(!tab.saving)v.dispatch({changes:f.edits})}}))}))??[]
    }catch{return []}
  },{delay:900}),hoverTooltip(async(view,pos)=>{
    const word=view.state.wordAt(pos);if(!word)return null
    const response=await query(view,'info',pos).catch(()=>undefined)
    if(!response?.info)return null
    return {pos:word.from,end:word.to,create:()=>{const dom=document.createElement('div');dom.className='es-type-hint';dom.textContent=response.info??'';return {dom}}}
  },{hoverTime:700}),keymap.of([{key:'F12',run:view=>{void jump(view).catch(studio.fail);return true}},{key:'Shift-Alt-f',run:view=>{format(view,studio,tab);return true}}])]
}
function format(view:EditorView,studio:Studio,tab:Tab){
  const doc=view.state.doc
  void manage({action:'assist',method:'format',id:studio.current,path:tab.path,text:doc.toString(),position:0},assistance,studio.signal).then(r=>{
    if(r.edits&&studio.project?.active===tab&&view.state.doc===doc)view.dispatch({changes:r.edits})
  }).catch(studio.fail)
}

function documentState(studio: Studio, tab: Tab) {
  const language = tab.path.endsWith('.json') ? json() : /\.[cm]?[jt]sx?$/.test(tab.path)
    ? javascript({ typescript: /tsx?$/.test(tab.path), jsx: tab.path.endsWith('x') }) : []
  return EditorState.create({ doc: tab.text, extensions: [
    EditorState.lineSeparator.of(tab.text.includes('\r\n') ? '\r\n' : '\n'),
    basicSetup, language, theme.of(palette()), EditorState.tabSize.of(2), keymap.of([indentWithTab]),
    languageTools(studio,tab),
    javascriptLanguage.data.of({ autocomplete:(context: CompletionContext) => completeContext(studio,tab.path,context) ?? completeEvent(studio,tab.path,context) }),
    EditorView.lineWrapping,
    EditorView.contentAttributes.of({ 'aria-label': `编辑 ${tab.path}`, autocorrect: 'off', autocapitalize:'none' }),
    EditorView.updateListener.of(update => {
      tab.state = update.state
      if (update.docChanged) {
        const dirty = update.state.sliceDoc() !== tab.text
        if (dirty !== tab.dirty) { tab.dirty = dirty; studio.publish() }
      }
    }),
  ] })
}

function Source({ tab, studio }: { tab: Tab; studio: Studio }) {
  const parent = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    const view = new EditorView({ parent: parent.current!, state: tab.state ?? documentState(studio, tab) })
    const refresh = () => view.dispatch({effects: theme.reconfigure(palette())})
    studio.format=()=>format(view,studio,tab)
    const observer = new MutationObserver(refresh)
    observer.observe(document.body, { attributes:true, attributeFilter:['data-ds-dark-theme'] })
    refresh()
    view.scrollDOM.scrollTop = tab.top
    view.scrollDOM.scrollLeft = tab.left
    if(studio.jump?.path===tab.path){
      const line=view.state.doc.line(Math.min(studio.jump.line,view.state.doc.lines))
      view.dispatch({selection:{anchor:Math.min(line.to,line.from+studio.jump.column-1)},scrollIntoView:true});studio.jump=undefined
    }
    if (matchMedia('(pointer:fine)').matches) view.focus()
    return () => {
      studio.format=undefined
      observer.disconnect()
      tab.top = view.scrollDOM.scrollTop
      tab.left = view.scrollDOM.scrollLeft
      tab.state = view.state
      view.destroy()
    }
  }, [studio, tab])
  return <div className="es-source" ref={parent}/>
}

export function Editor({ studio, scope, menu }: { studio: Studio; scope: PanelScope; menu: MenuProps }) {
  const row = useFileRows(menu)
  const project = studio.project
  const tab = project?.active
  const selected = React.useRef<HTMLButtonElement>(null)
  React.useLayoutEffect(() => { selected.current?.scrollIntoView({ block:'nearest', inline:'nearest' }) }, [tab])
  const edit = () => studio.settings(studio.current || 'new')
  return <section className="es-editor" aria-label="文件编辑器">
    {tab && project ? <>
      <div className="es-head es-tabs" data-window-drag>
        <button type="button" className="es-back" aria-label="返回文件树" onClick={() => {studio.pane='files'; studio.publish()}}><ui.IconChevronLeftOutlineRegular size={18}/></button>
        <div role="tablist" aria-label="打开的文件" className="es-tablist">{project.tabs.map(t =>
          <div key={t.path} className="es-tab" data-selected={t === tab} data-window-drag-exclude
            {...row({id:studio.current, path:t.path, directory:false}, undefined, false).trigger}>
            <button type="button" role="tab" ref={t === tab ? selected : undefined} aria-selected={t === tab} title={t.path}
              onClick={() => void studio.tabs.open(t.path)}><ui.FileTypeIcon path={t.path} size={16}/><span>{baseName(t.path)}</span></button>
            <button type="button" className="es-x" disabled={t.saving} data-dirty={t.dirty} aria-label={`关闭 ${baseName(t.path)}${t.dirty ? '（未保存）' : ''}`}
              onClick={() => studio.tabs.close(t)}><ui.IconCloseOutlineRegular size={13}/></button>
          </div>)}</div>
        <ui.Button className="es-icon" variant="ghost" size="sm" aria-label="保存文件" title="保存文件 (⌘/Ctrl S)" disabled={!tab.dirty || tab.saving}
          onClick={() => void studio.tabs.save(tab)}><ui.IconSaveOutlineRegular size={17}/></ui.Button>
        {/\.m?ts$/.test(tab.path)&&<ui.Button variant="ghost" size="sm" className="es-icon" aria-label="格式化" title="格式化 (Alt+Shift+F) · F12 转到定义" onClick={()=>studio.format?.()}>{'{}'}</ui.Button>}
        <FileAction scope={scope} path={tab.absolutePath}/>
      </div>
      {tab.conflict&&<div className="es-conflict" role="alert">{tab.conflict==='deleted'?'文件已移除，草稿仍保留':'外部版本与草稿冲突'}
        <button onClick={()=>download('draft-'+baseName(tab.path)+'.json',{path:tab.path,text:tab.state?.sliceDoc()})}>保留副本</button>
        {tab.conflict!=='deleted'&&<><details><summary>查看差异</summary><pre>磁盘版本：{'\n'}{tab.conflict.text}{'\n'}当前草稿：{'\n'}{tab.state?.sliceDoc()}</pre></details>
          <button onClick={()=>studio.tabs.resolve(tab,'reload')}>放弃草稿并重载</button><button onClick={()=>studio.tabs.resolve(tab,'merge')}>保留草稿，手动合并</button></>}</div>}
      <Source key={tab.path} studio={studio} tab={tab}/>
      <div className="es-status"><span>{tab.path}</span><span>{tab.saving ? '保存中…' : tab.dirty ? '未保存' : 'UTF-8'}</span></div>
    </> : <>
    <div className="es-empty-head" data-window-drag/>
    <div className="es-empty">
      <ui.IconCodeOutlineRegular size={34}/>
      {studio.loading ? '正在载入…' : <>
        <strong>{project ? '未打开文件' : '暂无脚本工作区'}</strong>
        <ui.Button variant={project ? 'outline' : 'primary'} size="sm" onClick={edit}>{project ? '管理 Hook' : '新建工作区'}</ui.Button>
      </>}
    </div></>}
  </section>
}
