import { constants } from 'node:fs'
import { copyFile, lstat, mkdir, readdir, realpath, rename, rm, writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { extname, join, relative, sep } from 'node:path'
import { editable, joinPath, leaf, under, validPart } from '../../shared/path.js'
import type { FileAction, Workspace } from '../../shared/protocol.js'
import { directory, maxBytes, resolveFile } from './files.js'

type Project = Omit<Workspace,'root'>

async function folderAt(root:string, path:string) {
  if (!path) return root
  for (const part of path.split('/')) {
    if (!validPart(part)) throw Error('无效的文件夹路径')
    root = await directory(join(root, part))
  }
  return root
}

async function exists(path:string) {
  try { await lstat(path); return true }
  catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return false
    throw error
  }
}

// Never operate recursively on data the file tree cannot show (including symlinks).
async function contents(root:string) {
  const entries:{path:string; directory:boolean}[] = []
  async function visit(folder:string) {
    for (const child of await readdir(join(root,folder), {withFileTypes:true})) {
      const path = joinPath(folder,child.name)
      if (!validPart(child.name) || !(child.isDirectory() || (child.isFile() && editable.test(child.name)))) {
        throw Error(`文件夹中存在未显示的项目：${path}`)
      }
      if (entries.length >= 3000) throw Error('文件夹条目过多')
      entries.push({path,directory:child.isDirectory()})
      if (child.isDirectory()) {
        await directory(join(root,path))
        await visit(path)
      } else {
        const stat = await lstat(join(root,path))
        if (!stat.isFile() || stat.nlink !== 1 || stat.size > maxBytes) throw Error(`无法操作：${path}`)
      }
    }
  }
  await visit('')
  return entries
}

async function duplicate(from:string, to:string, entries:Awaited<ReturnType<typeof contents>> | undefined) {
  if (!entries) return copyFile(from,to,constants.COPYFILE_EXCL)
  await mkdir(to,{mode:0o700})
  try {
    for (const item of entries) {
      const target = join(to,item.path)
      if (item.directory) await mkdir(target,{mode:0o700})
      else await copyFile(join(from,item.path),target,constants.COPYFILE_EXCL)
    }
  } catch (error) {
    await rm(to,{recursive:true,force:true})
    throw error
  }
}

/** Called under Store.locked. Rename back if the Hook registry cannot be committed. */
export async function manageFiles(action:FileAction, root:string, targetRoot:string, ws:Project, target:Project,
  persist:() => Promise<void>):Promise<string | undefined> {
  if (action.kind === 'new') {
    const destDir = await folderAt(targetRoot,action.folder)
    const name = action.name
    if (!validPart(name) || /[<>"|?*]|[. ]$/.test(name) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(name)) throw Error('名称不可用')
    if (!action.directory && !editable.test(name)) throw Error('请输入带扩展名的文本文件名，例如 script.ts')
    const path = joinPath(action.folder,name)
    if (path.length > 800) throw Error('路径太长')
    const dest = join(destDir,name)
    if (await exists(dest)) throw Error('已存在同名文件或文件夹')
    if (action.directory) await mkdir(dest,{mode:0o700})
    else await writeFile(dest,'',{flag:'wx',mode:0o600})
    return path
  }
  const from = action.directory ? await folderAt(root,action.path) : await resolveFile(root,action.path)
  const entries = action.directory ? await contents(from) : undefined
  const bound = ws.hooks.filter(h => under(h.entry,action.path))
  if (action.kind === 'delete') {
    const staged = join(root,`.removed-${randomUUID()}`)
    await rename(from,staged)
    try {
      if (bound.length) {
        ws.hooks = ws.hooks.filter(h => !bound.includes(h))
        await persist()
      }
    } catch (error) { await rename(staged,from); throw error }
    await rm(staged,{recursive:action.directory})
    return
  }
  const destDir = await folderAt(targetRoot,action.folder)
  if (action.directory) {
    const diff = relative(await realpath(from),await realpath(destDir))
    if (diff !== '..' && !diff.startsWith('..'+sep)) throw Error('不能将文件夹粘贴到自身或子目录')
  }
  const name = leaf(action.path)
  const ext = action.directory ? '' : extname(name)
  const base = name.slice(0,name.length-ext.length)
  let next = name
  for (let i = 1; await exists(join(destDir,next)); i++) {
    if (action.kind === 'move') throw Error('目标目录已有同名项目')
    next = `${base} 副本${i === 1 ? '' : ' '+i}${ext}`
  }
  const dest = join(destDir,next)
  const path = joinPath(action.folder,next)
  if (path.length > 800 || entries?.some(e => path.length+e.path.length+1 > 800)) throw Error('路径太长')
  if (target.hooks.some(h => under(h.entry,path))) throw Error('目标路径已绑定 Hook')
  if (action.kind === 'copy') {
    await duplicate(from,dest,entries)
    return path
  }
  if (bound.length && ws.id !== target.id) throw Error('跨工作区移动前，请先移除入口绑定，或改用复制')
  await rename(from,dest)
  try {
    if (bound.length) {
      for (const h of bound) h.entry = path + h.entry.slice(action.path.length)
      await persist()
    }
  } catch (error) { await rename(dest,from); throw error }
  return path
}
