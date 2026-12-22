import type {FilePart, ImagePart, MediaFactory, MediaSource, Reference, WorkingDirectory} from '../../shared/hooks.js'
import type {MediaInput} from '../../shared/wire.js'

const enc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
function base64(bytes:Uint8Array) {
  if (bytes.length>1024*1024) throw Error('MEDIA_TOO_LARGE')
  let result=''
  for (let i=0;i<bytes.length;i+=3) {
    const n=bytes[i]<<16 | (bytes[i+1]??0)<<8 | (bytes[i+2]??0)
    result+=enc[n>>>18]+enc[n>>>12&63]+(i+1<bytes.length?enc[n>>>6&63]:'=')+(i+2<bytes.length?enc[n&63]:'=')
  }
  return result
}

// The identity map is private to this invocation. Payload data never appears on a Part.
export class Media implements MediaFactory {
  readonly #inputs=new WeakMap<object,MediaInput>()
  lookup(part:object) {return this.#inputs.get(part)}
  bytes(name:string,media_type:string,data:Uint8Array) {
    if (!(data instanceof Uint8Array)) throw Error('INVALID_BYTES')
    return this.base64(name,media_type,base64(data))
  }
  base64(name:string,media_type:string,data:string):MediaSource {
    if (!name||name.length>180||/[\/\\\x00-\x1f]/.test(name)||!data||data.length>1398104||data.length%4||!/^[A-Za-z0-9+/]+={0,2}$/.test(data)) throw Error('INVALID_MEDIA')
    const size=data.length/4*3-(data.endsWith('==')?2:data.endsWith('=')?1:0)
    if (size>1048576) throw Error('MEDIA_TOO_LARGE')
    return Object.freeze({
      as_image:async()=>{
        if (!/^image\/(png|jpeg|webp|gif)$/.test(media_type)) throw Error('INVALID_IMAGE_TYPE')
        const image:ImagePart=Object.freeze({kind:'image',name,media_type,size,width:null,height:null})
        this.#inputs.set(image,{type:'image',name,mediaType:media_type,data});return image
      },
      as_file:async()=>{
        const file:FilePart=Object.freeze({kind:'file',name,size})
        this.#inputs.set(file,{type:'file',name,data});return file
      },
    })
  }
}

/** This constructs literal host file mentions. It grants no file read capability. */
export function workingDirectory(root:string):WorkingDirectory {
  const entry=(target:Reference['target'],input:string)=>{
    const path=input.replace(/\/$/,'')
    if (!path || path.length>800 || path.split('/').some(x=>!x||x==='.'||x==='..'||/[\x00-\x1f\\:"]/u.test(x))) throw Error('INVALID_REFERENCE')
    const name=path+(target==='directory'?'/':'')
    const text=/\s/.test(name)?'@"'+name+'"':'@'+name
    const reference:Reference=Object.freeze({kind:'reference',target,path:name,text})
    return Object.freeze({path:name,reference})
  }
  return Object.freeze({path:root,async get_file(path:string){return entry('file',path)},
    async get_directory(path:string){return entry('directory',path)}})
}
