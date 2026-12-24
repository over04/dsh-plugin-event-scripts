/** 文件或目录引用，不包含文件正文。 */
export interface Reference {readonly kind:'reference'; readonly target:'file'|'directory'; readonly path:string; readonly text:string}
/** 工作目录中的路径及可提交引用。 */
export interface PathReference {readonly path:string; readonly reference:Reference}
/** 会话工作目录；与脚本工作区目录不同。 */
export interface WorkingDirectory {
  readonly path:string
  get_file(path:string):Promise<PathReference>
  get_directory(path:string):Promise<PathReference>
}
/** 按本次投递需要转换为图片或文件部件。 */
export interface MediaSource {
  as_image():Promise<ImagePart>
  as_file():Promise<FilePart>
}
/** 从字节或 Base64 数据创建本次调用的媒体源。 */
export interface MediaFactory {
  bytes(name:string,media_type:string,data:Uint8Array):MediaSource
  base64(name:string,media_type:string,data:string):MediaSource
}

/** 消息文本引用，保留来源 ID。 */
export interface Quote { readonly kind:'quote'; readonly text:string; readonly message_id:string }
/** 图片元数据；宽高未知时为 null。 */
export interface ImagePart {readonly kind:'image'; readonly name:string; readonly media_type:string; readonly size:number; readonly width:number | null; readonly height:number | null}
/** 文件元数据，size 以字节计。 */
export interface FilePart {readonly kind:'file'; readonly name:string; readonly size:number}
/** 已准入的图片或文件部件。 */
export type Attachment = ImagePart | FilePart
/** 消息中单个有序部件。 */
export type Part = string | Attachment | Quote | Reference
/** 按传入顺序组合文本、附件、引用。各 get_* 方法返回对应部件。 */
export declare class Content {
  readonly parts:readonly Part[]
  constructor(...parts:Part[])
  get_images():readonly ImagePart[]
  get_files():readonly FilePart[]
  get_quotes():readonly Quote[]
  get_references():readonly Reference[]
  get_attachments():readonly Attachment[]
}
