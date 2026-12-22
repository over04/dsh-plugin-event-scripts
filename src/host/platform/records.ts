export function record(val:unknown):Record<string,unknown> {
  return val && typeof val==='object' && !Array.isArray(val) ? val as Record<string,unknown> : {}
}
export const str=(v:unknown)=>typeof v==='string' ? v : ''
export const count=(v:unknown)=>typeof v==='number' && Number.isSafeInteger(v) && v>=0 ? v : null

export function textOfRecord(m:Record<string,unknown>) {
  return Array.isArray(m.content)?m.content.map(b=>record(b).type==='text'?str(record(b).text):'').join(''):''
}
