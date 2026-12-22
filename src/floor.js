// Coordinates are the player's feet, in native pixels of the 400 × 255 hall.
export const desks=[[200,207],[52,134],[348,134],[63,216],[337,216],[150,134],[250,134]]
const blocks=desks.map(([x,y],i)=>[x-(i?47:55),y-5,x+(i?47:55),y+27])
blocks.push([78,58,322,110],[1,169,21,190],[379,169,399,190])
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x))
const inside=([x,y])=>x>=12&&x<=388&&y>=99&&y<=251&&
 !blocks.some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b)
export function nearest(x,y){
 x=clamp(Math.round(x),12,388)
 y=clamp(Math.round(y),99,251)
 if(inside([x,y]))return [x,y]
 const options=blocks.flatMap(([l,t,r,b])=>[[l-1,y],[r+1,y],[x,t-1],[x,b+1]]).filter(inside)
 return options.sort(([a,b],[c,d])=>Math.hypot(a-x,b-y)-Math.hypot(c-x,d-y))[0]
}
export function clear([x,y],[tx,ty]){
 const steps=Math.ceil(Math.hypot(tx-x,ty-y))
 for(let i=1;i<=steps;i++)if(!inside([Math.round(x+(tx-x)*i/steps),Math.round(y+(ty-y)*i/steps)]))return false
 return true
}
// A straight line whenever possible. Otherwise search only the visible
// corners of furniture, so a click can reach the other side of a table.
const corners=blocks.flatMap(([l,t,r,b])=>[[l-1,t-1],[l-1,b+1],[r+1,t-1],[r+1,b+1]]).filter(inside)
const distance=([x,y],[u,v])=>Math.hypot(x-u,y-v)
const edges=corners.map(a=>corners.map(b=>clear(a,b)?distance(a,b):Infinity))
export function path(from,to){
 const end=nearest(...to)
 if(clear(from,end))return [end]
 const nodes=[...corners,from,end], start=nodes.length-2,goal=start+1
 const costs=nodes.map(()=>Infinity),seen=new Set(),prev=[]
 costs[start]=0
 while(true){
   let u=-1
   for(let i=0;i<nodes.length;i++)if(!seen.has(i)&&costs[i]<(costs[u]??Infinity))u=i
   if(u===-1)return []
   if(u===goal)break
   seen.add(u)
   nodes.forEach((v,i)=>{
     if(seen.has(i))return
     const d=edges[u]?.[i]??(clear(nodes[u],v)?distance(nodes[u],v):Infinity)
     if(costs[u]+d<costs[i]){costs[i]=costs[u]+d;prev[i]=u}
   })
 }
 const route=[]
 for(let i=goal;i!==start;i=prev[i])route.unshift(nodes[i])
 return route
}
export function slide(x,y,dx,dy){
 const next=[x+dx,y+dy]
 const safe=p=>inside(p)&&inside(p.map(Math.round))
 if(safe(next))return next
 if(safe([next[0],y]))return [next[0],y]
 if(safe([x,next[1]]))return [x,next[1]]
 return [x,y]
}
