export function streak(date,read){
 let t=Date.parse(date)
 let days=0
 while(days<3660){
   const value=read('daily.'+new Date(t).toISOString().slice(0,10))
   if(!value||!/^\d+\/100$/.test(value))break
   days++
   t-=86400000
 }
 return days
}

export function postcard(root,{date,label,result,reviews,days,shipped}){
 const box=document.createElement('details')
 const title=document.createElement('summary')
 title.textContent='Result card · '+days+' day shipping streak'
 const canvas=document.createElement('canvas')
 canvas.width=900
 canvas.height=460
 canvas.style.cssText='width:100%;max-width:520px;display:block;margin:12px auto'
 canvas.setAttribute('aria-label',[date,label,result,reviews+' mentor wins',days+' day streak'].join(' · '))
 const c=canvas.getContext('2d')
 function text(s,x,y,size,color='#fff5da'){
   c.fillStyle=color
   c.font='bold '+size+'px monospace'
   c.fillText(s,x,y)
 }
 c.fillStyle='#231f39'
 c.fillRect(0,0,900,460)
 for(let i=0;i<9;i++){
   c.fillStyle=i%2?'#ffce59':'#9c89ef'
   c.fillRect(i*100,0,100,12)
 }
 text('SHIPPD',44,95,58)
 text(label.toUpperCase()+' / '+date,440,87,31,'#9ceed7')
 text(result,40,234,108,'#ffce59')
 text(shipped?'SHIPPED':'MISSED',631,224,44)
 for(let i=0;i<2;i++){
   c.fillStyle=i<reviews?'#83efbf':'#695986'
   c.fillRect(48+i*50,293,40,40)
 }
 text('Mentors '+reviews+'/2',158,325,31)
 text(days+' day streak',575,325,32,'#83efbf')
 text('BITCAMP    /    Can you beat my run?',45,415,31)
 const save=document.createElement('a')
 save.textContent='Save PNG'
 save.download='shippd-'+date+'.png'
 save.href=canvas.toDataURL()
 box.append(title,canvas,save)
 root.append(box)
}
