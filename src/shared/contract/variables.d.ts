/** 按命名空间共享变量。用 satisfies VariableSchema 保留键名；空数组要注明元素类型。 */
export interface VariableSchema {
  /** 同一命名空间应共用一份声明。不同用途请使用不同名称。 */
  readonly namespace:string
  /** 按会话隔离，跨绑定、跨脚本工作区共享。 */
  readonly session?:VariableDefaults
  /** 仅执行脚本所在工作区的所有绑定共享。 */
  readonly workspace?:VariableDefaults
  /** 当前 DSH 配置下跨会话和脚本工作区共享，重启保留。 */
  readonly global?:VariableDefaults
}
type VariableScalar = string | number | boolean
type VariableDefaults = Readonly<Record<string, VariableScalar | readonly VariableScalar[]>>
type WideScalar<T> = T extends number ? number : T extends boolean ? boolean : string
type VariableType<T> = T extends readonly (infer V)[] ? readonly WideScalar<V>[] : WideScalar<T>

/** 每个操作由宿主串行处理。读取返回快照，未写入时使用声明的默认值。 */
export interface Variable<T> {
  /** 读取最新值。 */
  get():Promise<T>
  /** 持久保存新值。 */
  set(value:T):Promise<void>
  /** 删除已保存值，后续读取使用默认值。 */
  reset():Promise<void>
  /** 是否有已保存值（与是否等于默认值无关）。 */
  exists():Promise<boolean>
  /** 当前值等于 expected 才原子替换；返回是否替换。 */
  compare_and_set(expected:T, next:T):Promise<boolean>
}
export interface NumberVariable extends Variable<number> {
  /** 原子加，默认加一，返回新值。 */
  increment(amount?:number):Promise<number>
  /** 原子减，默认减一，返回新值。 */
  decrement(amount?:number):Promise<number>
  /** 仅当新值更大才写入，适合按轮次去重。 */
  set_if_greater(value:number):Promise<boolean>
}
export interface BooleanVariable extends Variable<boolean> {
  /** 反转并返回新值。 */
  toggle():Promise<boolean>
}
export interface ArrayVariable<T> extends Variable<readonly T[]> {
  /** 原子追加，返回新长度。 */
  push(value:T):Promise<number>
  /** 保存空数组。与 reset 不同，不会恢复为初始数组。 */
  clear():Promise<void>
}
type VariableHandle<T> = [T] extends [number] ? NumberVariable : [T] extends [boolean] ? BooleanVariable :
  [T] extends [readonly (infer V)[]] ? ArrayVariable<V> : Variable<T>
/** 只包含声明过且本事件有权使用的作用域。 */
export type Variables<D extends VariableSchema, HasSession extends boolean> = {
  readonly [S in keyof D as S extends 'workspace' | 'global' | (HasSession extends true ? 'session' : never) ? S : never]: {
    readonly [K in keyof D[S]]: VariableHandle<VariableType<D[S][K]>>
  }
}
