import { basicSetup } from 'codemirror'
import { Compartment, EditorState } from '@codemirror/state'
import { EditorView, keymap } from '@codemirror/view'
import { indentWithTab } from '@codemirror/commands'
import { javascript, javascriptLanguage } from '@codemirror/lang-javascript'
import type { CompletionContext } from '@codemirror/autocomplete'
import { json } from '@codemirror/lang-json'
import { oneDark } from '@codemirror/theme-one-dark'
import { FileAction, React, ui } from './native.js'
import type { PanelScope } from './host.js'
import type { Tab, Studio } from './studio.js'

const theme = new Compartment()
const palette = () => document.body.hasAttribute('data-ds-dark-theme') ? oneDark : []
const baseName = (path: string) => path.split('/').at(-1)

// Completion for the generated event parameter, independent of the editor language server.
function completeEvent(studio: Studio, path: string, context: CompletionContext) {
  const token = context.matchBefore(/\bevent\.\w*/)
  const hook = studio.workspace?.hooks.find(h => h.entry === path)
  if (!token || !hook) return null
  const fields = { text:'string', sessionId:'string', timestamp:'number', type:hook.event,
    ...(hook.event === 'input.enter' ? { mode:'queue | steer', attachmentCount:'number' }
      : { messageId:'string', turn:'number', step:'number' }) }
  return { from:token.from + 'event.'.length, options:Object.entries(fields).map(([label,detail]) => ({ label, detail, type:'property' })) }
}

function documentState(studio: Studio, tab: Tab) {
  const language = tab.path.endsWith('.json') ? json() : /\.[cm]?[jt]sx?$/.test(tab.path)
    ? javascript({ typescript: /tsx?$/.test(tab.path), jsx: tab.path.endsWith('x') }) : []
  return EditorState.create({ doc: tab.text, extensions: [
    EditorState.lineSeparator.of(tab.text.includes('\r\n') ? '\r\n' : '\n'),
    basicSetup, language, theme.of(palette()), EditorState.tabSize.of(2), keymap.of([indentWithTab]),
    javascriptLanguage.data.of({ autocomplete:(context: CompletionContext) => completeEvent(studio,tab.path,context) }),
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
    const observer = new MutationObserver(refresh)
    observer.observe(document.body, { attributes:true, attributeFilter:['data-ds-dark-theme'] })
    refresh()
    view.scrollDOM.scrollTop = tab.top
    view.scrollDOM.scrollLeft = tab.left
    if (matchMedia('(pointer:fine)').matches) view.focus()
    return () => {
      observer.disconnect()
      tab.top = view.scrollDOM.scrollTop
      tab.left = view.scrollDOM.scrollLeft
      tab.state = view.state
      view.destroy()
    }
  }, [studio, tab])
  return <div className="es-source" ref={parent}/>
}

export function Editor({ studio, scope }: { studio: Studio; scope: PanelScope }) {
  const project = studio.project
  const tab = project?.active
  const selected = React.useRef<HTMLButtonElement>(null)
  React.useLayoutEffect(() => { selected.current?.scrollIntoView({ block:'nearest', inline:'nearest' }) }, [tab])
  const edit = () => { studio.edit = studio.current || 'new'; studio.publish() }
  return <section className="es-editor" aria-label="文件编辑器">
    {tab && project ? <>
      <div className="es-head es-tabs">
        <button type="button" className="es-back" aria-label="返回文件树" onClick={() => {studio.pane='files'; studio.publish()}}><ui.IconChevronLeftOutlineRegular size={18}/></button>
        <div role="tablist" aria-label="打开的文件" className="es-tablist">{project.tabs.map(t =>
          <div key={t.path} className="es-tab" data-selected={t === tab}>
            <button type="button" role="tab" ref={t === tab ? selected : undefined} aria-selected={t === tab} title={t.path}
              onClick={() => void studio.open(t.path)}><ui.FileTypeIcon path={t.path} size={16}/><span>{baseName(t.path)}</span></button>
            <button type="button" className="es-x" disabled={t.saving} data-dirty={t.dirty} aria-label={`关闭 ${baseName(t.path)}${t.dirty ? '（未保存）' : ''}`}
              onClick={() => studio.close(t)}><ui.IconCloseOutlineRegular size={13}/></button>
          </div>)}</div>
        <ui.Button className="es-icon" variant="ghost" size="sm" aria-label="保存文件" title="保存文件 (⌘/Ctrl S)" disabled={!tab.dirty || tab.saving}
          onClick={() => void studio.save(tab)}><ui.IconSaveOutlineRegular size={17}/></ui.Button>
        <FileAction scope={scope} path={tab.absolutePath}/>
      </div>
      <Source studio={studio} tab={tab}/>
      <div className="es-status"><span>{tab.path}</span><span>{tab.saving ? '保存中…' : tab.dirty ? '未保存' : 'UTF-8'}</span></div>
    </> : <div className="es-empty">
      <ui.IconCodeOutlineRegular size={34}/>
      {studio.loading ? '正在载入…' : <>
        <strong>{project ? '选择文件开始编辑' : '创建第一个脚本工作区'}</strong>
        <span>{project ? '从文件树打开文件，或在工作区中管理 Hook。' : '每个工作区都是独立的 TypeScript 项目。'}</span>
        <ui.Button variant={project ? 'outline' : 'primary'} size="sm" onClick={edit}>{project ? '管理 Hook' : '新建工作区'}</ui.Button>
      </>}
    </div>}
  </section>
}
