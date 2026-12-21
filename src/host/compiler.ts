import { existsSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type * as TS from 'typescript'
import { directory, readText, resolveFile } from './files.js'

interface Project { root:string; hooks:{id:string; entry:string; handler:string}[] }

// Keep the execution Worker independent of the full protocol and compiler libraries.
function project(value:unknown): value is Project {
  return !!value && typeof value === 'object' && 'root' in value && typeof value.root === 'string' &&
    'hooks' in value && Array.isArray(value.hooks) && value.hooks.every((h:unknown) =>
      !!h && typeof h === 'object' && 'id' in h && typeof h.id === 'string' && 'entry' in h && typeof h.entry === 'string' &&
      'handler' in h && typeof h.handler === 'string' && /^\w+$/.test(h.handler))
}

/** One program per project. Check only the modules reachable from each entry; never import the scripts. */
export async function compile(input: unknown) {
  if (!Array.isArray(input) || !input.every(project)) throw Error('无效的编译参数')
  const ts = (await import('typescript')).default
  const typeRoot = dirname(dirname(fileURLToPath(import.meta.resolve('@types/node/package.json'))))
  const failures: {id:string; error:string}[] = []
  const verified: {id:string; files:{path:string; version:string}[]}[] = []
  for (const {root, hooks} of input) {
    const entries = new Map<string, string>()
    for (const {id, entry} of hooks) {
      try {
        const path = await resolveFile(await directory(root), entry)
        await readText(path) // same size, regular file and encoding checks as the editor
        entries.set(id, path)
      } catch (error) { failures.push({id, error:`${entry}：${error instanceof Error ? error.message : String(error)}`}) }
    }
    if (!entries.size) continue
    const options: TS.CompilerOptions = {
      target:ts.ScriptTarget.ES2022, module:ts.ModuleKind.NodeNext, noEmit:true, skipLibCheck:true,
      strict:true, noImplicitAny:false, allowImportingTsExtensions:true, allowJs:true,
      erasableSyntaxOnly:true, verbatimModuleSyntax:true, noUncheckedSideEffectImports:true,
      types:['node'], typeRoots:[typeRoot], paths:{ 'dsh-event-scripts':[join(root, 'dsh-event-scripts.d.ts')] },
    }
    // Check argument compatibility against the selected SDK handler. A void target ignores
    // the inferred return type: the actual result is validated by the runtime, including null.
    const contract = join(root, '.dsh-arguments.mts')
    const names = [...new Set(hooks.map(h => h.handler))]
    const signatures = names.map(name =>
      `export type ${name} = (...args: Parameters<import('dsh-event-scripts').${name}>) => void`).join('\n')
    const host = ts.createCompilerHost(options)
    const read = host.readFile
    host.readFile = path => resolve(path) === contract ? signatures : read(path)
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
          // Node executes the source tree directly: TS may have substituted foo.ts for a missing foo.js.
          if (dependency && !dependency.isDeclarationFile && spec.text.startsWith('.') &&
              !(ts.isImportDeclaration(node) && node.importClause?.isTypeOnly) &&
              !existsSync(resolve(dirname(source.fileName), spec.text))) return `${label}：找不到模块 ${spec.text}`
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
      const expected = signaturesByName.get(hooks.find(h => h.id === id)!.handler)
      if (!actual?.getCallSignatures().length) {
        failures.push({id,error:`${relative(root,path)}：入口必须 default 导出函数`})
      } else if (expected && !checker.isTypeAssignableTo(actual,expected)) {
        failures.push({id,error:`${relative(root,path)}：Hook 参数不匹配，应接收 ${checker.typeToString(expected,source,ts.TypeFormatFlags.InTypeAlias)}`})
      } else {
        const paths = new Set([...seen].map(file => file.fileName))
        for (const filename of ['dsh-event-scripts.d.ts','package.json']) paths.add(join(root,filename))
        const files = [...paths].map(path => {
          const stat = statSync(path,{throwIfNoEntry:false})
          return {path, version:stat ? `${stat.size}:${stat.mtimeMs}:${stat.ctimeMs}` : ''}
        })
        verified.push({id,files})
      }
    }
  }
  return {failures,verified}
}
