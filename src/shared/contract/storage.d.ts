export interface Collection<Key,T> {
  get(key:Key):Promise<T | null>
  query():AsyncIterable<T>
}
export type Json = null | boolean | number | string | readonly Json[] | {readonly [key:string]:Json}
export interface Entry {readonly key:string; readonly value:Json; readonly version:string}
export interface StoreView { get(key:string):Promise<Entry | null>; has(key:string):Promise<boolean> }
export interface Store extends StoreView {
  set(key:string,value:Json,guard?:{if_version:string | null}):Promise<Entry>
  delete(key:string,guard?:{if_version:string}):Promise<boolean>
}
export interface Cache extends StoreView {
  set(key:string,value:Json,options:{ttl_ms:number}):Promise<Entry>
  delete(key:string):Promise<boolean>
}
export interface StorageOwner {readonly state:StoreView; readonly cache:StoreView}
export type Writable<T> = T & {readonly state:Store; readonly cache:Cache}
