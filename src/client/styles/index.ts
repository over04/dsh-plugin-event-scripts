import tools from './tools.css'
import workbench from './workbench.css'
import editor from './editor.css'
import dialogs from './dialogs.css'
import layout from './layout.css'
import debug from './debug.css'

// Preserve cascade order when injecting the plugin stylesheet.
export default [workbench, editor, dialogs, layout, debug, tools].join('\n')
