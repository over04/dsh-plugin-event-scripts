/** Shared by the file tree, Hook picker and host-side path validation. */
export const validPart = (part: string) => !!part && !part.startsWith('.') && part !== 'node_modules' && !/[\\/:\x00-\x1f]/.test(part)
export const under = (path:string, parent:string) => path === parent || path.startsWith(parent + '/')
export const parentOf = (path:string) => path.split('/').slice(0,-1).join('/')
export const leaf = (path:string) => path.split('/').at(-1) ?? ''
export const joinPath = (folder:string, name:string) => folder ? `${folder}/${name}` : name
export const editable = /\.(?:[cm]?[jt]s|tsx|jsx|json|md|txt|ya?ml|css)$/i
