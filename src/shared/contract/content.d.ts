export interface Reference {readonly kind:'reference'; readonly target:'file'|'directory'; readonly path:string; readonly text:string}
export interface PathReference {readonly path:string; readonly reference:Reference}
export interface WorkingDirectory {
  readonly path:string
  get_file(path:string):Promise<PathReference>
  get_directory(path:string):Promise<PathReference>
}
export interface MediaSource {
  as_image():Promise<ImagePart>
  as_file():Promise<FilePart>
}
export interface MediaFactory {
  bytes(name:string,media_type:string,data:Uint8Array):MediaSource
  base64(name:string,media_type:string,data:string):MediaSource
}

export interface Quote { readonly kind:'quote'; readonly text:string; readonly message_id:string }
export interface ImagePart {readonly kind:'image'; readonly name:string; readonly media_type:string; readonly size:number; readonly width:number | null; readonly height:number | null}
export interface FilePart {readonly kind:'file'; readonly name:string; readonly size:number}
export type Attachment = ImagePart | FilePart
export type Part = string | Attachment | Quote | Reference
export declare class Content {
  readonly parts:readonly Part[]
  constructor(...parts:Part[])
  get_images():readonly ImagePart[]
  get_files():readonly FilePart[]
  get_quotes():readonly Quote[]
  get_references():readonly Reference[]
  get_attachments():readonly Attachment[]
}
