import {spots,portrait,shirts} from './room.js'
import {briefs} from './briefs.js'
const $=q=>document.querySelector(q)
export const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
export function movement(enabled,visit,paint){
 let pos=null,frame,route=[]
 function move(x,y){
   cancelAnimationFrame(frame)
   pos??={x:200,y:179,step:0}
   x=clamp(Math.round(x),20,380)
   y=clamp(Math.round(y),173,248)
   if(y>190)x=x<200?128:272
   route=[[pos.x,180],[x,180],[x,y]]
   if(pos.x===x)route=[[x,y]]
   function advance(){
     const [tx,ty]=route[0]
     const speed=reduced?500:4
     pos.x+=clamp(tx-pos.x,-speed,speed)
     pos.y+=clamp(ty-pos.y,-speed,speed)
     pos.step=Math.floor((pos.x+pos.y)/7)%2
     if(tx===pos.x&&ty===pos.y)route.shift()
     if(route.length)frame=requestAnimationFrame(advance)
     else pos.step=0
     paint()
   }
   frame=requestAnimationFrame(advance)
 }
 function sit(){cancelAnimationFrame(frame);pos=null}
 function go(i){
   const [x,y]=spots[i]
   if(i)move(y>200?(x<200?128:272):x,y>200?224:181)
   else sit()
 }
 $('#room').onclick=e=>{
   if(!enabled())return
   const {left,top,width,height}=e.target.getBoundingClientRect()
   move((e.clientX-left)*400/width,(e.clientY-top)*255/height)
   const [tx,ty]=route.at(-1)
   const mark=document.createElement('i')
   mark.className='destination'
   mark.style.left=tx/4+'%'
   mark.style.top=ty/2.55+'%'
   $('#map').append(mark)
   setTimeout(()=>mark.remove(),550)
 }
 document.addEventListener('keydown',e=>{
   if(!enabled()||e.altKey||e.ctrlKey||e.metaKey||$('dialog[open]')||e.target.matches('input,select'))return
   const dir={w:[0,-1],a:[-1,0],s:[0,1],d:[1,0],arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]}[e.key.toLowerCase()]
   if(e.key==='Escape'){visit(0);return}
   const {x,y}=pos||{x:200,y:180}
   if(e.key.toLowerCase()==='e'){
     const distance=([a,b])=>Math.hypot(a-x,b-y)
     visit(spots.indexOf([...spots].sort((a,b)=>distance(a)-distance(b))[0]))
   }
   if(!dir)return
   e.preventDefault()
   if(y>190&&dir[0])move(x,180)
   else move(x+dir[0]*18,y+dir[1]*18)
 })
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
