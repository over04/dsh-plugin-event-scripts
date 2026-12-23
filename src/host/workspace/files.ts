import { randomUUID } from 'node:crypto'
import { lstat, mkdir, readFile, readdir, rename, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { Tree } from '../../shared/protocol.js'
import { editable, validPart } from '../../shared/path.js'

export const maxBytes = 1024 * 1024

export async function replace(path: string, data: string) {
  const tmp = `${path}.${randomUUID()}.tmp`
  await writeFile(tmp, data, { flag: 'wx', mode: 0o600 })
  try { await rename(tmp, path) }
  catch (error) { await unlink(tmp).catch(() => {}); throw error }
}

export async function directory(path: string, create = false) {
  if (create) await mkdir(path, { recursive: true, mode: 0o700 })
  if (!(await lstat(path)).isDirectory()) throw Error('工作区目录无效，不支持符号链接')
  return path
}

export async function listFiles(root: string) {
  const result: Tree = []
  const visit = async (dir: string, prefix: string) => {
    const items = await readdir(dir, { withFileTypes: true })
    items.sort((a,b) => Number(b.isDirectory()) - Number(a.isDirectory()) || a.name.localeCompare(b.name))
    for (const item of items) {
      if (!validPart(item.name) || item.isSymbolicLink()) continue
      const path = prefix + item.name
      if (result.length >= 3000) throw Error('项目文件过多，最多显示 3000 个条目')
      if (item.isDirectory()) {
        result.push({ path, directory: true })
        await visit(await directory(join(dir, item.name)), path + '/')
      } else if (item.isFile() && editable.test(path)) result.push({ path, directory: false })
    }
  }
  await visit(root, '')
  return result
}

export async function resolveFile(root: string, path: string, creating = false) {
  const parts = path.split('/')
  if (!editable.test(path) || !parts.every(validPart)) throw Error('无效的工作区路径')
  let dir = root
  for (const name of parts.slice(0,-1)) dir = await directory(join(dir, name), creating)
  const absolute = join(dir, parts[parts.length - 1])
  if (!creating) {
    const info = await lstat(absolute)
    if (!info.isFile() || info.nlink !== 1 || info.size > maxBytes) throw Error('仅支持 1 MB 以内的常规文本文件')
  }
  return absolute
}

export async function readText(absolute: string) {
  return new TextDecoder('utf-8', { fatal:true, ignoreBOM:true }).decode(await readFile(absolute))
}
