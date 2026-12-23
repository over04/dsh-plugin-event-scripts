import { test } from 'node:test'
import assert from 'node:assert/strict'
import { host, bindSource } from '../fixtures/workspace.mjs'
import { input, submission, testAgent } from '../fixtures/agent.mjs'

test('原生图片及文件按原件身份拆分，确认对应回答成功后才续发',async t=>{
  const h=await host(t)
  const {sent,pre,agent,append}=testAgent(h)
  await bindSource(h,'prompt.beforeSend','media',[
    `const {submission}=ctx.get_run(), {content}=submission`,
    `submission.dispatch_policy='after_success'; submission.original_policy='manual'`,
    `submission.send(new Content('图',content.get_images()[0]))`,
    `submission.send(content.get_files()[0]); return null`,
  ])
  await h.enable()
  const image={type:'image',attachment:{attachmentId:'a',name:'a.png',mediaType:'image/png',bytes:2,width:1,height:1}}
  const file={type:'file',attachment:{attachmentId:'f',name:'a.pdf',bytes:3}}
  const original={id:'orig',role:'user',source:{kind:'user'},content:[image,file]}
  assert.deepEqual((await pre([original])).messages,[],JSON.stringify(h.warnings))
  assert.equal(sent.length,1);assert.equal(sent[0].content[1].attachment,image.attachment)
  const idle = Promise.withResolvers()
  agent.whenIdle = () => idle.promise
  h.listeners.get('agent/inbox/claimed')({agent,message:sent[0],turn:5})
  append('turn/end',{turn:4,reason:{kind:'completed'}})
  assert.equal(sent.length,1)
  append('user/message',sent[0])
  append('assistant/message',{turn:5,step:1,message:{role:'assistant',content:[{type:'text',text:'完成'}]}})
  append('turn/end',{turn:5,reason:{kind:'completed'}})
  append('turn/end',{turn:5,reason:{kind:'completed'}})
  await Promise.resolve()
  assert.equal(sent.length,1,'轮次结束时驱动仍在收尾')
  idle.resolve()
  await Promise.resolve()
  assert.equal(sent.length,2);assert.equal(sent[1].content[0].attachment,file.attachment)
  assert.deepEqual(h.warnings,[])
})


test('媒体和 @ 引用：原生准入保留内容顺序，文本命令不执行', async t=>{
  const h=await host(t)
  const {sent}=testAgent(h)
  h.services.workingDirectory={host:()=>undefined,get:()=>'/project'}
  h.services.llm={listProviders:()=>[{id:'b'}],listModels:async()=>[{provider:'b',id:'common',inputModalities:['text','image']}]}
  const admitted=[]
  h.services.attachments={
    async admitEncodedFile({data,name}) {assert.equal(data,'QUJD');return {attachmentId:'stored-file',bytes:3,name}},
    async admitPromptContent(parts) {
      admitted.push(parts)
      return parts.map(p=>p.type==='image'?{type:'image',attachment:{attachmentId:'stored-image',name:p.name}}:p)
    },
  }
  await bindSource(h,'input.beforeSubmit','media-import',[
    `const {media,submission}=ctx.get_run()`,
    `const cwd=ctx.get_session().cwd!`,
    `const file=await media.bytes('note.txt','text/plain',new Uint8Array([65,66,67])).as_file()`,
    `const image=await media.base64('shot.png','image/png','YWJj').as_image()`,
    `const src=await cwd.get_file('src/main.ts'), dir=await cwd.get_directory('目录 示例')`,
    `const content=new Content('/compact',src.reference,image,dir.reference,file)`,
    `if (content.get_references().length!==2) throw Error('refs')`,
    `submission.send(content);return null`,
  ])
  await h.enable()
  const event=submission()
  const {ticket}=await h.op('compose',{event})
  assert.ok(ticket,JSON.stringify(h.warnings))
  await h.op('commit',{sessionId:event.sessionId,ticket})
  assert.equal(admitted.length,1)
  assert.deepEqual(sent[0].content.map(b=>b.text??b.attachment.attachmentId),['/compact','@src/main.ts','stored-image','@"目录 示例/"','stored-file'])
})
