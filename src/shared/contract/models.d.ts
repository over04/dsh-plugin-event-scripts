/** 模型以服务方标识和模型标识联合定位。 */
export interface ModelRef { readonly provider_id:string; readonly model_id:string }
/** 模型目录条目；未公布的模态或上下文容量为 null。 */
export interface Model extends ModelRef {
  readonly name:string; readonly modalities:readonly string[] | null; readonly context_limit:number | null
  /** 对文本作本地估算，不是服务方结算值。 */
  estimate_tokens(text:string):number
}
/** 当前服务方可用的模型。 */
export interface Provider { readonly id:string; readonly name:string; readonly models:readonly Model[] }
/** 本次执行的只读模型目录快照。 */
export interface Settings {
  readonly providers:readonly Provider[]
  /** 按服务方标识查询。 */
  get_provider(id:string):Provider | null
  /** 汇总全部服务方的模型。 */
  get_models():readonly Model[]
  /** 使用联合标识查找；找不到返回 null。 */
  get_model(ref:ModelRef):Model | null
}
/** 缓存命中率采用互斥的输入、缓存读、缓存写分桶，不包含模型输出。 */
export type CacheUsage = {readonly kind:'known'; readonly rate:number; readonly prompt_tokens:number} |
  {readonly kind:'unknown'; readonly reason:'missing'|'empty'|'inconsistent'}
/** 未上报的计数为 null，不能当作零。汇总按 token 加权，而非计算百分比平均数。 */
export interface Usage {
  /** 未命中缓存的普通输入，不含缓存读写。 */
  readonly input_tokens:number | null
  /** 输出令牌数，包括推理。 */
  readonly output_tokens:number | null
  /** 模型报告的输入与输出合计。 */
  readonly total_tokens:number | null
  /** 从缓存读取的输入。 */
  readonly cached_input_tokens:number | null
  /** 新写入缓存的输入。 */
  readonly cache_write_tokens:number | null
  /** 输出中的推理令牌，不能再计入总量。 */
  readonly reasoning_tokens:number | null
  /** 至少一项基本计数（输入、输出、合计）或一次尝试缺失。 */
  readonly partial:boolean
  /** kind 为 known 时 rate 在 0～1 之间；缺报或分母为零时为 unknown。 */
  readonly cache:CacheUsage
}
