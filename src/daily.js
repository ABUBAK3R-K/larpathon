// Pin the puzzle at check-in. A run crossing midnight keeps its original date.
export function dailySetup(count,now=Date.now()){
 const day=Math.floor((now+19800000)/86400000)
 const date=new Date(day*86400000).toISOString().slice(0,10)
 function pick(slot,n){
   let x=(day+Math.imul(slot,2654435761))>>>0
   x=Math.imul(x^(x>>>16),0x7feb352d)
   x=Math.imul(x^(x>>>15),0x846ca68b)
   return ((x^(x>>>16))>>>0)%n
 }
 return {date,run:(day*13)%count+count*pick(1,12),brand:pick(2,6),
   keys:[pick(3,4),pick(4,4)],checks:[5,6,7,8].map(i=>pick(i,100))}
}
export function grade(shipping,id,reviews,build,pitch){
 if(!shipping)return 0
 const quality=(shipping-100)/[30,26,23][id]
 return Math.floor(60*quality*quality)+10*reviews+10*(build>=22)+10*(pitch>=6)
}
export function dailyRecord(date,value,store){
 const key='bitcamp.daily.'+date
 const saved=store.getItem(key)
 if(saved!==null)return {first:saved,practice:true}
 store.setItem(key,value)
 return {first:value,practice:false}
}
