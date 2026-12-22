import type { Attachment, FilePart, ImagePart, Part, Quote, Reference } from '../../shared/hooks.js'
import { freeze } from './values.js'

export class Content {
  readonly parts:readonly Part[]
  constructor(...parts:Part[]) { this.parts=freeze([...parts]); freeze(this) }
  get_images() { return freeze(this.parts.filter((part):part is ImagePart => typeof part !== 'string' && part.kind === 'image')) }
  get_files() { return freeze(this.parts.filter((part):part is FilePart => typeof part !== 'string' && part.kind === 'file')) }
  get_references() { return freeze(this.parts.filter((part):part is Reference=>typeof part!=='string' && part.kind==='reference')) }
  get_quotes() { return freeze(this.parts.filter((part):part is Quote => typeof part !== 'string' && part.kind === 'quote')) }
  get_attachments() { return freeze(this.parts.filter((part):part is Attachment => typeof part !== 'string' && (part.kind === 'image' || part.kind === 'file'))) }
}
