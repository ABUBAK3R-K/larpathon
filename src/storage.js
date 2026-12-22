const key='shippd.v1'
let best={}
try {
  const saved=JSON.parse(localStorage.getItem(key))
  for(const i of [0,1,2]){
    const n=saved?.[i]
    if(Number.isInteger(n)&&n>=100&&n<=[130,126,123][i]) best[i]=n
  }
} catch {}
export const personal=i=>best[i]
export function save(i,n){
  if(!n||n<=(best[i]||0)) return
  best[i]=n
  try { localStorage.setItem(key,JSON.stringify(best)) } catch {}
}
export async function copy(text){
  try {await navigator.clipboard.writeText(text); return true}
  catch {return false}
}
