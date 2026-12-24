/** 事件时刻的只读集合。使用 for await (const item of collection.query()) 迭代。 */
export interface Collection<Key,T> {
  /** 按标识或编号查找，找不到返回 null。 */
  get(key:Key):Promise<T | null>
  /** 按快照顺序遍历全部记录。 */
  query():AsyncIterable<T>
}
/** 私有存储接受的可序列化值。 */
export type Json = null | boolean | number | string | readonly Json[] | {readonly [key:string]:Json}
/** 版本号可用于条件写入。 */
export interface Entry {readonly key:string; readonly value:Json; readonly version:string}
/** 旧绑定私有存储的只读视图，资源相同的不同绑定仍互相隔离。 */
export interface StoreView { get(key:string):Promise<Entry | null>; has(key:string):Promise<boolean> }
/** 持久状态。if_version 为 null 时仅允许首次创建，版本不符则拒绝写入。 */
export interface Store extends StoreView {
  set(key:string,value:Json,guard?:{if_version:string | null}):Promise<Entry>
  delete(key:string,guard?:{if_version:string}):Promise<boolean>
}
/** 内存临时缓存。ttl_ms 为 1～86400000 毫秒，重启后清空。 */
export interface Cache extends StoreView {
  set(key:string,value:Json,options:{ttl_ms:number}):Promise<Entry>
  delete(key:string):Promise<boolean>
}
/** state 与 cache 由当前绑定分区，和 get_vars() 共享变量分开存储。 */
export interface StorageOwner {readonly state:StoreView; readonly cache:StoreView}
/** 允许修改旧绑定私有存储的资源视图。 */
export type Writable<T> = T & {readonly state:Store; readonly cache:Cache}
