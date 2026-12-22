import {spots,portrait,shirts} from './room.js'
import {briefs} from './briefs.js'
const $=q=>document.querySelector(q)
export const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
import {path,slide} from './floor.js'
export function movement(enabled,visit,paint){
 const held=new Set()
 const directions={w:[0,-1],a:[-1,0],s:[0,1],d:[1,0],arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]}
 let pos=null,frame=0,route=[],last=0,walked=0
 function stop(){
   cancelAnimationFrame(frame)
   frame=0;last=0;route=[];held.clear()
   if(pos)pos.step=0
 }
 function schedule(){
   pos??={x:200,y:179,step:0}
   if(!frame)frame=requestAnimationFrame(advance)
 }
 function advance(time){
   frame=0
   if(!enabled()){stop();return}
   const amount=Math.min(5,(last?time-last:16)*.142)
   last=time
   const oldX=pos.x,oldY=pos.y
   if(held.size){
     let x=0,y=0
     for(const k of held){x+=directions[k][0];y+=directions[k][1]}
     const size=Math.hypot(x,y)||1
     for(let left=amount;left>0;left-=1){
       const delta=Math.min(1,left)/size
       ;[pos.x,pos.y]=slide(pos.x,pos.y,delta*x,delta*y)
     }
   }else if(route.length){
     const [x,y]=route[0],d=Math.hypot(x-pos.x,y-pos.y)
     if(reduced||d<=amount){pos.x=x;pos.y=y;route.shift()}
     else{pos.x+=(x-pos.x)*amount/d;pos.y+=(y-pos.y)*amount/d}
   }
   walked+=Math.hypot(pos.x-oldX,pos.y-oldY)
   pos.step=reduced?0:Math.floor(walked/6)%2
   if(held.size||route.length)schedule()
   else stop()
   paint()
 }
 function move(x,y){
   stop()
   schedule()
   route=path([Math.round(pos.x),Math.round(pos.y)],[x,y])
   if(reduced&&route.length)route=[route.at(-1)]
   return route.at(-1)
 }
 function sit(){stop();pos=null}
 function go(i){
   if(!i)return sit()
   const [x,y]=spots[i]
   move(x,y>200?y-22:y+44)
 }
 $('#room').onclick=e=>{
   if(!enabled())return
   const {left,top,width,height}=e.target.getBoundingClientRect()
   const end=move((e.clientX-left)*400/width,(e.clientY-top)*255/height)
   if(!end)return
   const mark=document.createElement('i')
   mark.className='destination'
   mark.style.left=end[0]/4+'%'
   mark.style.top=end[1]/2.55+'%'
   $('#map').append(mark)
   setTimeout(()=>mark.remove(),550)
 }
 document.addEventListener('keydown',e=>{
   if(!enabled()||e.altKey||e.ctrlKey||e.metaKey||$('dialog[open]')||e.target.matches('input,select,textarea'))return
   const k=e.key.toLowerCase()
   if(k==='escape'){visit(0);return}
   if(k==='e'&&!e.repeat){
     const {x,y}=pos||{x:200,y:180}
     const distance=([a,b])=>Math.hypot(a-x,b-y)
     visit(spots.indexOf([...spots].sort((a,b)=>distance(a)-distance(b))[0]))
   }
   if(!Object.hasOwn(directions,k))return
   e.preventDefault()
   if(!e.repeat){route=[];held.add(k);schedule();if(!last)advanceTap(k)}
 })
 function advanceTap(k){
   const [x,y]=directions[k]
   ;[pos.x,pos.y]=slide(pos.x,pos.y,x*2,y*2)
   paint()
 }
 document.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()))
 window.addEventListener('blur',stop)
 return {get pos(){return pos},go,sit}
}
export function mobileHud(){
 const compact=matchMedia('(max-width:800px),(max-height:600px) and (max-width:1100px)')
 const labels={tour:['Help','How to play'],teams:['Teams','Meet teams'],look:['Outfit','Outfit'],scores:['Scores','Leaderboard'],laptop:['Laptop','My laptop'],brief:['Brief','Project brief']}
 const fit=()=>{
   const small=compact.matches
   for(const [id,names] of Object.entries(labels))$('#'+id).textContent=names[small?0:1]
   $('.tools a[href="?quick"]').textContent=small?'Sprint':'Quick sprint ↗'
   $(small?'.location':'#dock').append($('#bank'))
 }
 fit()
 compact.addEventListener('change',fit)
 if(!document.fullscreenEnabled||!document.documentElement.requestFullscreen)return
 const expand=document.createElement('button')
 expand.id='expand'
 expand.textContent='⛶'
 expand.setAttribute('aria-label','Enter fullscreen')
 expand.onclick=async()=>{
   try{
     if(document.fullscreenElement)await document.exitFullscreen()
     else await document.documentElement.requestFullscreen()
   }catch{expand.hidden=true}
 }
 document.addEventListener('fullscreenchange',()=>{
   expand.setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen')
   expand.textContent=document.fullscreenElement?'×':'⛶'
 })
 $('.tools').append(expand)
}

export function setupDesk(){
 const el=document.createElement('div')
 el.id='deskView'
 el.innerHTML='<canvas width="400" height="255"></canvas><div class="wood"></div>'
 document.body.prepend(el)
 const keyboard=document.createElement('div')
 keyboard.id='keys'
 keyboard.innerHTML='<div>'+Array.from({length:44},(_,i)=>'<i>'+'1234567890−QWERTYUIOP↵ASDFGHJKL↑←ZXCVBNM,↓→ '[i]+'</i>').join('')+'</div><b></b><b></b>'
 keyboard.setAttribute('aria-hidden','true')
 document.body.append(keyboard)
}
export function deskView(on,avatar){
 const was=document.body.classList.contains('atDesk')
 document.body.classList.toggle('atDesk',on)
 if(on){
   const ctx=$('#deskView canvas').getContext('2d')
   ctx.drawImage($('#room'),0,0)
   $('#keys').style.setProperty('--sleeve',shirts[avatar.shirt])
   $('#keys').style.setProperty('--skin',['#ffcca0','#d58b5c','#9c5742','#ffdfb9'][avatar.skin])
 }
 if(on!==was){
   window.scrollTo(0,0)
   $('#panel').scrollTop=0
 }
}
const key='bitcamp.board.v1'
let rankings=[]
try{
 const stored=JSON.parse(localStorage.getItem(key))
 if(Array.isArray(stored))rankings=stored.filter(x=>x&&Number.isInteger(x.points)&&x.points>0&&x.points<300&&briefs.some(b=>b.title===x.title)&&['Pip','Cleo','Jay','Sol'].includes(x.name)).slice(0,10)
}catch{}
export function leaderboard(){
 return '<h3>Hall of fame · This browser</h3>'+(rankings.length?'<ol>'+rankings.map(({name,title,points})=>'<li>'+name+' · '+title+' <b>'+points+'</b></li>').join('')+'</ol>':'<p>Submit a project to record your first score.</p>')
}
const dayId=Date.now()
export function ceremony(name,title,points,avatar,ranked=true){
 const old=rankings.find(x=>x.id===dayId)
 if(ranked&&(!old||points>old.points)){
   rankings=rankings.filter(x=>x.id!==dayId)
   rankings.push({name,title,points,id:dayId})
   rankings.sort((a,b)=>b.points-a.points)
   rankings=rankings.slice(0,10)
   try{localStorage.setItem(key,JSON.stringify(rankings))}catch{}
 }
 const win=points>=160
 const rank=rankings.findIndex(x=>x.id===dayId)+1
 $('#awards').innerHTML=`<div class="prize"><canvas width="32" height="34"></canvas><div><strong>${points>=190?'Grand prize!':win?'Bitcamp champion!':'Project accepted'}</strong><p>${rank?'Day best · #'+rank+' on this browser':'Outside the top 10'} · ${win?points+' points':(160-points)+' more for a trophy'}</p></div></div><details><summary>View overall leaderboard</summary>${leaderboard()}</details>`
 portrait($('#awards canvas'),avatar)
 if(!ranked){
   $('#awards details').remove()
   $('#awards p').textContent='Bitcamp · '+points+' pts'
 }
 if(win)$('#awards .prize').classList.add('winner')
 if(win&&!reduced){
   const shower=document.createElement('div')
   shower.id='confetti'
   for(let i=0;i<75;i++){
     const p=document.createElement('i')
     p.style.cssText=`left:${Math.random()*99}%;background:${['#ffce59','#78efbe','#ad95ff','#ff7257'][i%4]};animation-delay:${Math.random()}s`
     shower.append(p)
   }
   document.body.append(shower)
   setTimeout(()=>shower.remove(),3500)
 }
}
