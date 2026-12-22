import {newGame,step,score,tasks,scenarios} from './game.js'
import {copy} from './storage.js'
export function parseRace(value){
 if(!/^[012]~[CDRUTWFSAHB-]{7,13}$/.test(value))return null
 let s=newGame(Number(value[0]))
 for(const code of value.slice(2)){
   const next=step(s,code==='-'?'Wait':code)
   if(next===s)return null
   s=next
 }
 return s.status==='won'?s:null
}
export const encodeRace=s=>s.scenarioId+'~'+s.history.map(e=>e.code==='Wait'?'-':e.code).join('')
export const opponent=parseRace(new URLSearchParams(globalThis.location?.search).get('race'))
export function raceResult(s){
 document.querySelector('#raceResult')?.remove()
 const box=document.createElement('section')
 box.id='raceResult'
 document.querySelector('#result').append(box)
 if(s.status==='won'){
   const link=new URL(location.pathname,location.origin)
   link.searchParams.set('quick','')
   link.searchParams.set('race',encodeRace(s))
   const btn=document.createElement('button')
   btn.textContent='Challenge a friend'
   btn.onclick=async()=>{
     const text='Beat my '+score(s)+' on '+scenarios[s.scenarioId].name+' · '+link.href
     if(await copy(text))btn.textContent='Challenge copied!'
     else{
       const field=document.createElement('textarea')
       field.readOnly=true
       field.value=text
       field.setAttribute('aria-label','Friend challenge')
       btn.replaceWith(field)
       field.select()
     }
   }
   box.append(btn)
 }
 const key='bitcamp.ghost.'+s.scenarioId
 let best
 try{
   best=parseRace(localStorage.getItem(key))
   if(best?.scenarioId!==s.scenarioId)best=null
   if(s.status==='won'&&score(s)>(score(best||newGame())||0))localStorage.setItem(key,encodeRace(s))
 }catch{}
 const friend=opponent?.scenarioId===s.scenarioId
 const rival=friend?opponent:best
 if(!rival)return
 const diff=(score(s)||0)-score(rival)
 const title=document.createElement('p')
 title.textContent=(friend?'Friend':'Previous best')+' · '+score(rival)+' pts · '+(diff===0?'Tie':Math.abs(diff)+' points '+(diff>0?'ahead':'behind'))
 box.append(title)
 const replay=document.createElement('button')
 replay.textContent='Play both timelines'
 const tracks=document.createElement('div')
 const caption=document.createElement('p')
 box.append(replay,tracks,caption)
 let frame
 replay.onclick=()=>{
   cancelAnimationFrame(frame)
   tracks.replaceChildren()
   const lines=[]
   for(const [name,run] of [['You',s],[friend?'Friend':'Best',rival]]){
     for(const lane of ['hands','wifi']){
       const line=document.createElement('div')
       line.className='raceLine'
       line.textContent=name+' · '+lane
       const strip=document.createElement('span')
       for(const e of run.history.filter(e=>e.lane===lane)){
         const mark=document.createElement('i')
         mark.title=tasks[e.code][0]
         mark.style.cssText='left:'+e.start/78*100+'%;width:'+(e.end-e.start)/78*100+'%;background:'+(e.code==='Wait'?'#aaa':lane==='hands'?'#5942bd':'#ff913d')
         strip.append(mark)
       }
       line.append(strip)
       tracks.append(line)
       lines.push(strip)
     }
   }
   const start=performance.now()
   function show(t){
     if(!box.isConnected||box.closest('[hidden]'))return
     const n=matchMedia('(prefers-reduced-motion:reduce)').matches?78:Math.min(78,Math.floor((t-start)/80))
     for(const line of lines)line.style.clipPath='inset(0 '+(100-n/78*100)+'% 0 0)'
     const working=run=>run.history.filter(e=>e.start<=n&&e.end>n).map(e=>tasks[e.code][0]).join(' + ')||'Done'
     caption.textContent=n===78?'Finish · Your sprint '+(score(s)||0)+' vs '+score(rival):'Minute '+n+' · You — '+working(s)+' · Rival — '+working(rival)
     if(n<78)frame=requestAnimationFrame(show)
   }
   frame=requestAnimationFrame(show)
 }
}
