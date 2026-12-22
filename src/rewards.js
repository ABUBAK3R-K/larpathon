const rewards=[
 ['First launch','Ship a project','Heart sticker'],
 ['Clean sweep','Ship after two perfect reviews','Ice hoodie'],
 ['Against the clock','Ship exactly at six','Lightning sticker'],
 ['Podium','Earn at least 190 points','Midnight hoodie']
]
export function trophyCase(read){
 return '<details class="case"><summary>Trophy cabinet · '+rewards.filter((_,i)=>read('badge'+i)).length+'/4</summary>'+
 rewards.map(([name,goal,item],i)=>'<p><b>'+name+'</b><br>'+(read('badge'+i)?'Unlocked · '+item:goal+' for the '+item)+'</p>').join('')+'</details>'
}
export function unlock(read,keep,reviews,elapsed,points){
 const fresh=[]
 ;[true,reviews===2,elapsed===78,points>=190].forEach((earned,i)=>{
   if(earned&&!read('badge'+i)){
     keep('badge'+i,'1')
     fresh.push(rewards[i][2])
   }
 })
 return fresh
}
