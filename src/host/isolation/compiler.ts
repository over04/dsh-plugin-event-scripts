import { realpath } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { parentPort, workerData } from 'node:worker_threads'
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { build } from 'esbuild'
import type * as TS from 'typescript'
import { directory, readText, resolveFile } from '../workspace/files.js'

import {assist} from './language.js'
import {configSchema,validateSettings,type Schema,type Assist} from '../../shared/studio.js'
import type {Hook} from '../../shared/protocol.js'
interface Project {overlay?:Assist; root:string; hooks:Hook[] }

declare const __HOOK_TYPES__:string
function project(value:unknown): value is Project {
  return !!value && typeof value === 'object' && 'root' in value && typeof value.root === 'string' &&
    'hooks' in value && Array.isArray(value.hooks) && value.hooks.every((h:unknown) =>
      !!h && typeof h === 'object' && 'id' in h && typeof h.id === 'string' && 'entry' in h && typeof h.entry === 'string' &&
      'event' in h && typeof h.event === 'string' && /^\w+\.\w+$/.test(h.event))
}

/** Produce self-contained ESM. Never fall through to a package from DSH or an ancestor workspace. */
async function bundle(root:string, entry:string) {
  const base=await realpath(root)
  const result=await build({
    absWorkingDir:root,entryPoints:[entry],bundle:true,write:false,platform:'node',target:'node24',
    format:'esm',charset:'utf8',logLevel:'silent',tsconfigRaw:{compilerOptions:{verbatimModuleSyntax:true}},
    banner:{js:`import { createRequire as __requireForNode } from 'node:module'; const require = __requireForNode(process.execPath);`},
    plugins:[{name:'project',setup(api){
      api.onResolve({filter:/^dsh-event-scripts$/},()=>({path:'sdk',namespace:'sdk'}))
      api.onLoad({filter:/.*/,namespace:'sdk'},()=>({contents:'export const Content = globalThis.__dshContent'}))
      api.onLoad({filter:/.*/,namespace:'file'},async ({path})=>{
        const rel=relative(base,await realpath(path))
        if (isAbsolute(rel)||rel==='..'||rel.startsWith('..'+sep)) throw Error('依赖越出脚本项目：'+rel)
        return undefined
      })
    }}],
  })
  const file=result.outputFiles[0]
  if (file.contents.length>8*1024*1024) throw Error('入口及依赖打包后不能超过 8 MiB')
  return file.text
}

// Only exported literal objects are accepted. Never evaluate project code for the settings UI.
function settings(ts:typeof TS,source:TS.SourceFile):Schema {
  function literal(n:TS.Expression):unknown {
    if(ts.isAsExpression(n)||ts.isSatisfiesExpression(n)||ts.isParenthesizedExpression(n))return literal(n.expression)
    if(ts.isStringLiteral(n)||ts.isNoSubstitutionTemplateLiteral(n))return n.text
    if(ts.isNumericLiteral(n))return Number(n.text)
    if(n.kind===ts.SyntaxKind.TrueKeyword||n.kind===ts.SyntaxKind.FalseKeyword)return n.kind===ts.SyntaxKind.TrueKeyword
    if(ts.isPrefixUnaryExpression(n)&&n.operator===ts.SyntaxKind.MinusToken&&ts.isNumericLiteral(n.operand))return -Number(n.operand.text)
    if(ts.isObjectLiteralExpression(n))return Object.fromEntries(n.properties.map(p=>{
      if(!ts.isPropertyAssignment(p)||!(ts.isIdentifier(p.name)||ts.isStringLiteral(p.name)))throw Error('配置只接受静态键值')
      return [p.name.text,literal(p.initializer)]
    }))
    throw Error('配置只接受静态字面量')
  }
  for(const s of source.statements)if(ts.isVariableStatement(s)&&s.modifiers?.some(m=>m.kind===ts.SyntaxKind.ExportKeyword)){
    for(const d of s.declarationList.declarations)if(ts.isIdentifier(d.name)&&d.name.text==='config'&&d.initializer)return configSchema.parse(literal(d.initializer))
  }
  return {}
}

/** One TypeScript program per workspace. The host, not the editable project, supplies the SDK contract. */
async function compile(input: unknown) {
  if (!project(input)) throw Error('无效的编译参数')
  const ts = (await import('typescript')).default
  const failures: {id:string; error:string}[] = []
  const verified: {id:string; code:string;config:Schema}[] = []
  const {root,hooks}=input
  const entries = new Map<string, string>()
  const types = join(root,'.dsh-sdk.d.mts')
  const nodeTypes=dirname(dirname(createRequire(import.meta.url).resolve('@types/node/package.json')))
  const manifest=JSON.parse(await readText(await resolveFile(root,'package.json')))
  if (manifest.type!=='module') throw Error('项目缺少标准 npm 配置')
  for (const {id, entry} of hooks) {
    try {
      const path = await resolveFile(await directory(root), entry)
      await readText(path) // same size, regular file and encoding checks as the editor
      entries.set(id, path)
    } catch (error) { failures.push({id, error:`${entry}：${error instanceof Error ? error.message : String(error)}`}) }
  }
  if (!entries.size&&!input.overlay) return {failures,verified}
  const options: TS.CompilerOptions = {
    target:ts.ScriptTarget.ES2022, module:ts.ModuleKind.NodeNext, noEmit:true, skipLibCheck:true,
    strict:true, noImplicitAny:false, allowImportingTsExtensions:true, allowJs:true,
    verbatimModuleSyntax:true, noUncheckedSideEffectImports:true, resolveJsonModule:true,
    types:['node'], typeRoots:[nodeTypes], lib:['lib.es2022.d.ts'], paths:{ 'dsh-event-scripts':[types] },
  }
  // Check argument compatibility against the selected SDK handler. A void target ignores
  // the inferred return type: the actual result is validated by the runtime, including null.
  const contract = join(root, '.dsh-arguments.mts')
  const names = [...new Set(hooks.map(h => h.event))]
  const signatures = names.map(name =>
    `export type ${name.replace('.', '_')} = (...args: Parameters<import('dsh-event-scripts').Handler<'${name}'>>) => void`).join('\n')
  const overlay=input.overlay
  const host = ts.createCompilerHost(options)
  // Resolve the bundled contract even if a local package shadows the SDK in node_modules.
  const {readFile:read, fileExists} = host
  host.fileExists = path => resolve(path) === types || fileExists(path)
  host.readFile = path => overlay && resolve(path)===resolve(root,overlay.path) ? overlay.text : resolve(path) === contract ? signatures : resolve(path) === types ? __HOOK_TYPES__ : read(path)
  if(overlay)return assist(ts,root,host,options,overlay)
  const program = ts.createProgram([...entries.values(),contract], options, host)
  const checker = program.getTypeChecker()
  const args = program.getSourceFile(contract)
  const signaturesByName = new Map<string,TS.Type>()
  if (args) for (const node of args.statements) {
    if (ts.isTypeAliasDeclaration(node)) signaturesByName.set(node.name.text,checker.getTypeAtLocation(node))
  }
  const inspect = (source: TS.SourceFile, seen: Set<TS.SourceFile>): string | undefined => {
    if (seen.has(source) || source.isDeclarationFile || program.isSourceFileFromExternalLibrary(source)) return
    seen.add(source)
    const diagnostic = program.getSyntacticDiagnostics(source)[0] ?? program.getSemanticDiagnostics(source)[0]
    const label = relative(root, source.fileName)
    if (diagnostic) {
      const pos = source.getLineAndCharacterOfPosition(diagnostic.start ?? 0)
      return `${label}:${pos.line+1}:${pos.character+1} · ${ts.flattenDiagnosticMessageText(diagnostic.messageText, ' ')}`
    }
    const visit = (node: TS.Node): string | undefined => {
      const spec = ts.isImportDeclaration(node) || ts.isExportDeclaration(node) ? node.moduleSpecifier :
        ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword ? node.arguments[0] : undefined
      if (spec && ts.isStringLiteral(spec)) {
        const dependency = checker.getSymbolAtLocation(spec)?.declarations?.find(ts.isSourceFile)
        if (dependency) return inspect(dependency, seen)
      }
      return ts.forEachChild(node, visit)
    }
    return ts.forEachChild(source, visit)
  }
  for (const [id, path] of entries) {
    const source = program.getSourceFile(path)
    if (!source) { failures.push({id,error:`无法读取 ${relative(root,path)}`}); continue }
    const seen = new Set<TS.SourceFile>()
    const error = inspect(source, seen)
    if (error) { failures.push({id,error}); continue }
    const module = checker.getSymbolAtLocation(source)
    const handler = module && checker.getExportsOfModule(module).find(s => s.name === 'default')
    const actual = handler && checker.getTypeOfSymbolAtLocation(handler,source)
    const expected = signaturesByName.get(hooks.find(h => h.id === id)!.event.replace('.', '_'))
    if (!actual?.getCallSignatures().length) {
      failures.push({id,error:`${relative(root,path)}：入口必须 default 导出函数`})
    } else if (!expected) {
      failures.push({id,error:'无法解析 SDK 签名：'+relative(root,path)})
    } else if (!checker.isTypeAssignableTo(actual,expected)) {
      failures.push({id,error:`${relative(root,path)}：Hook 参数不匹配，应接收 ${checker.typeToString(expected,source,ts.TypeFormatFlags.InTypeAlias)}`})
    } else {
      try {
        const config=settings(ts,source)
        validateSettings(config,hooks.find(h=>h.id===id)?.settings)
        verified.push({id,config,code:await bundle(root,path)})
      }
      catch (error) { failures.push({id,error:`${relative(root,path)}：${error instanceof Error?error.message:String(error)}`}) }
    }
  }
  return {failures,verified}
}

parentPort!.postMessage(await compile(workerData))
