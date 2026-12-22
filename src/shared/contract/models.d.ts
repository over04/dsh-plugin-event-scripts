export interface ModelRef { readonly provider_id:string; readonly model_id:string }
export interface Model extends ModelRef {
  readonly name:string; readonly modalities:readonly string[] | null; readonly context_limit:number | null
  estimate_tokens(text:string):number
}
export interface Provider { readonly id:string; readonly name:string; readonly models:readonly Model[] }
export interface Settings {
  readonly providers:readonly Provider[]
  get_provider(id:string):Provider | null
  get_models():readonly Model[]
  get_model(ref:ModelRef):Model | null
}
export interface Usage {
  readonly input_tokens:number | null; readonly output_tokens:number | null; readonly total_tokens:number | null
  readonly cached_input_tokens:number | null; readonly cache_write_tokens:number | null
  readonly reasoning_tokens:number | null; readonly partial:boolean
}
