import type * as TS from 'typescript'
import {relative,resolve,isAbsolute,sep} from 'node:path'
import type {Assist} from '../../shared/studio.js'

// A transient language service: no writes, config execution or persistent snapshots.
export function assist(ts:typeof TS,root:string,host:TS.CompilerHost,options:TS.CompilerOptions,request:Assist){
  const file=resolve(root,request.path)
  const service=ts.createLanguageService({
    fileExists:host.fileExists,readFile:host.readFile,directoryExists:host.directoryExists,getDirectories:host.getDirectories,getDefaultLibFileName:host.getDefaultLibFileName,
    getCompilationSettings:()=>({...options,noUnusedLocals:true}),getCurrentDirectory:()=>root,
    getScriptFileNames:()=>[file],getScriptVersion:()=>'0',
    getScriptSnapshot:p=>{const body=host.readFile(p);return body===undefined?undefined:ts.ScriptSnapshot.fromString(body)},
  })
  const format={...ts.getDefaultFormatCodeSettings('\n'),indentSize:2,tabSize:2,convertTabsToSpaces:true}
  const edits=(list:readonly TS.TextChange[])=>list.map(c=>({from:c.span.start,to:c.span.start+c.span.length,insert:c.newText}))
  try{
    if(request.method==='format')return {edits:edits(service.getFormattingEditsForDocument(file,format))}
    if(request.method==='info'){
      const info=service.getQuickInfoAtPosition(file,request.position)
      const where=service.getDefinitionAtPosition(file,request.position)?.[0]
      const path=where?relative(root,where.fileName).split(sep).join('/'):''
      const target=where&&path&&!isAbsolute(path)&&!path.startsWith('..')&&!path.startsWith('.')&&!path.startsWith('node_modules/')?service.getProgram()?.getSourceFile(where.fileName):undefined
      const pos=target&&where?target.getLineAndCharacterOfPosition(where.textSpan.start):undefined
      return {info:info?[ts.displayPartsToString(info.displayParts),ts.displayPartsToString(info.documentation)].filter(Boolean).join('\n'):undefined,
        target:pos?{path,line:pos.line+1,column:pos.character+1,offset:where?.textSpan.start}:undefined}
    }
    const diagnostics=[...service.getSyntacticDiagnostics(file),...service.getSemanticDiagnostics(file),...service.getSuggestionDiagnostics(file)]
    return {issues:diagnostics.slice(0,50).map((d,i)=>{
      const from=d.start??0,to=from+(d.length??0)
      const fixes=i>=5?[]:service.getCodeFixesAtPosition(file,from,to,[d.code],format,{allowTextChangesInNewFiles:false})
        .filter(f=>f.changes.length===1&&f.changes[0].fileName===file&&!f.commands?.length).slice(0,3)
        .map(f=>({name:f.description,edits:edits(f.changes[0].textChanges)}))
      return {from,to,warning:d.category!==ts.DiagnosticCategory.Error||d.code===6133||d.code===6192,fixes,message:`TS${d.code} · `+ts.flattenDiagnosticMessageText(d.messageText,' ')}
    })}
  }finally{service.dispose()}
}
