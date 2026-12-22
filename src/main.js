import {scenarios,newGame,step,preview,score,bonus,active,cost,lock,event,missing,tasks,daily} from './game.js'
import {personal,save,copy} from './storage.js'
import {earliest} from './game.js'
import {opponent,raceResult} from './race.js'
import {camp,begin,updateDay} from './day.js'

const $=q=>document.querySelector(q)
const paths={
 C:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
 D:'M6 18a5 5 0 010-10 7 7 0 0113 1 4.5 4.5 0 01-1 9M12 21V11m-4 4 4-4 4 4',
 R:'M3 5h13v14H3zM16 10l6-4v12l-6-4',
 U:'M12 16V3M6 9l6-6 6 6M3 15v6h18v-6',
 T:'M10 14a5 5 0 007 0l4-4a5 5 0 00-7-7l-2 2M14 10a5 5 0 00-7 0l-4 4a5 5 0 007 7l2-2',
 W:'M5 2h10l5 5v15H5zM9 12h7m-7 4h5M14 2v6h6',
 F:'M3 10v4m5-9v14m5-17v20m5-15v10m4-7v4',
 S:'M3 11a9 9 0 119 10 9 9 0 01-8-5M3 5v6h6M11 9l4 3-4 3z',
 A:'M2 5h20v14H2zM5 15h5m3 0h6M5 11h3m3 0h8',
 H:'M3 3h18v18H3zM3 18l6-6 4 4 3-3 5 5M15 8h1',
 Wait:'M5 3h14M5 21h14M7 3v5l10 8v5M17 3v5L7 16v5',
 B:'M3 12h17m-7-7 7 7-7 7',
 restart:'M3 11a9 9 0 119 10 9 9 0 01-8-5M3 4v7h7',
 hands:'M7 12V5a1.5 1.5 0 013 0v6-8a1.5 1.5 0 013 0v8-6a1.5 1.5 0 013 0v7-4a1.5 1.5 0 013 0v7a7 7 0 01-13 4l-4-7q1-3 5 0z',
 wifi:'M2 8q10-9 20 0M5 12q7-6 14 0m-11 4q4-4 8 0m-4 4h.1',
 off:'M3 9h4l6-5v16l-6-5H3zM17 10l5 5m0-5-5 5',
 on:'M3 9h4l6-5v16l-6-5H3zM16 9q3 3 0 6m3-9q6 6 0 12',
 check:'M4 12l5 5L20 6'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`
const time=t=>Math.floor((1002+t)/60)%12+':'+String((1002+t)%60).padStart(2,'0')
const pct=n=>Math.min(100,n/78*100)+'%'
const selector=$('#scenario')
scenarios.forEach(({name},i)=>selector.add(new Option(name,i)))
selector.add(new Option('Daily · '+scenarios[daily()].name,'daily'))
$('#you').insertAdjacentHTML('afterbegin',icon('hands'))
$('#wifi').insertAdjacentHTML('afterbegin',icon('wifi'))
$('#restart').insertAdjacentHTML('afterbegin',icon('restart'))
$('#sound').innerHTML=icon('off')
for(const c of 'CDRUTWFSAH'){
  $(tasks[c][3]?'#extras':'#must').insertAdjacentHTML('beforeend',`<button data-code="${c}"></button>`)
}
const buttons=[...document.querySelectorAll('[data-code]')]
let state=newGame(),previous={},marker,sound=false,audio,share
function beep(freq){
  if(!sound)return
  try{
    audio??=new AudioContext()
    const osc=audio.createOscillator(),gain=audio.createGain()
    osc.frequency.value=freq
    gain.gain.value=.055
    gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.14)
    osc.connect(gain).connect(audio.destination)
    osc.start()
    osc.stop(audio.currentTime+.15)
  }catch{}
}
$('#sound').onclick=e=>{
  sound=!sound
  e.currentTarget.innerHTML=icon(sound?'on':'off')
  e.currentTarget.setAttribute('aria-pressed',sound)
  beep(600)
}
function interval(e,ghost=false){
  const {start,end,code,lane}=e
  const el=document.createElement('div')
  el.className=ghost?'ghost':code==='Wait'?'block wait':'block'
  if(end>78) el.classList.add('over')
  el.style.left=pct(start)
  el.style.width=pct(Math.min(78,end)-start)
  const label=tasks[code][0]+' · '+time(start)+'–'+time(end)
  el.title=label
  el.setAttribute('role','img')
  el.setAttribute('aria-label',label)
  if(!ghost){
    const short={C:'Core',D:'Deploy',U:'Upload',R:'Record',W:'Copy',S:'Replay'}
    el.innerHTML='<i></i><span>'+(short[code]?'<strong>'+short[code]+'</strong>'+icon(code):icon(code))+'</span>'
  }
  $('.lane.'+lane).append(el)
  return el
}
function ghost(btn){
  $('.ghost')?.remove()
  if(!btn)return
  const e=preview(state,btn.dataset.code)
  if(e)interval(e,true)
}
function timeline(){
  ghost()
  $('#head').style.left=pct(state.elapsed)
  $('#previous').hidden=marker==null
  $('#previous').style.left=pct(marker||0)
  $('#previous').title='Previous finish · '+time(marker||0)
  state.history.forEach((e,i)=>{
    let el=$('#block'+i)
    if(!el){
      el=interval(e)
      el.id='block'+i
      el.offsetWidth
    }
    const fill=pct(78*(state.elapsed-e.start)/(e.end-e.start))
    el.firstChild.style.width=fill
    el.classList.toggle('pending',e.end>state.elapsed)
  })
}
function row(btn){
  const c=btn.dataset.code,[name,,,pts,freeze]=tasks[c]
  const reason=lock(state,c),done=c!=='Wait'&&event(state,c)
  const duration=cost(state,c),end=done?done.end:state.elapsed+duration
  const cut=!!(freeze&&event(state,freeze)&&!done)
  const danger=!reason&&(end>78||(end===78&&c!=='B'))
  btn.setAttribute('aria-disabled',!!reason)
  btn.className=[done?'done':'',cut?'cut':'',danger?'danger':'',c==='B'?'primary':''].join(' ')
  let info=done?(end>state.elapsed?'Until ':'')+time(end):reason||((danger?'! ':'→ ')+time(end))
  const warning=!reason&&({D:'Locks game extras',U:'Locks captions'})[c]
  const minutes=duration?duration+' min':'Idle'
  if(c==='Wait'||c==='B'){
    btn.innerHTML=icon(c)+`<span>${name} · ${minutes}</span>`+(!reason?`<small>${info}</small>`:'')
    return
  }
  btn.innerHTML=icon(done&&end<=state.elapsed?'check':c)+`<span>${name}${warning?'<small>'+warning+'</small>':''}</span>
    ${pts?'<em>+'+pts+' pts</em>':''}<b>${minutes}</b><small>${info}</small>`
}
function outcome(){
  const {elapsed,history,scenarioId:id,status}=state
  const won=status==='won', submitted=event(state,'B')
  const title=won?'Shipped at '+time(elapsed)+' PM':submitted?'Missed by '+(elapsed-78)+' min':'Deadline reached'
  $('#result h2').textContent=title
  $('#result').className=won?'success':'danger'
  $('#detail').textContent=won?`100 base + ${bonus(state)} extras + ${78-elapsed} spare = ${score(state)} pts`:
    submitted?'Submission finished at '+time(elapsed)+' PM.':'Unfinished at 6 PM — '+[...missing(state,78),'B'].map(c=>tasks[c][0]).join(', ')+'.'
  const idle=history.reduce((v,e)=>v+(e.code==='Wait'?e.end-e.start:0),0)
  const extra=history.filter(e=>tasks[e.code][3]).sort((a,b)=>b.end-b.start-(a.end-a.start))[0]
  const recording=event(state,'R'),deploy=event(state,'D')
  let tip=won?'You kept your hands busy through both transfers.':'Start a transfer early and work while it runs.'
  if(id===0&&recording&&(!deploy||recording.end<=deploy.start)) tip='You recorded before deploying. Try doing both together.'
  else if(idle) tip='Try filling the wait with a hands-on task.'
  else if(!won&&extra) tip=`Skip “${tasks[extra.code][0]}” to save ${extra.end-extra.start} min.`
  else if(!won&&!missing(state,78).length)tip='Both links were ready. Reserve four minutes for Submit.'
  $('#tip').textContent=(idle?`Your hands were idle for ${idle} min. `:'')+tip
  share=['SHIPPD',selector.value==='daily'?'Daily '+new Date(Date.now()+19800000).toISOString().slice(0,10):'',scenarios[id].name,won?score(state)+' pts':title,time(elapsed)+' PM','Can you match it?'].filter(Boolean).join(' · ')
  $('#copy').textContent='Copy result'
  $('#result input').hidden=true
  $('#retry').focus({preventScroll:true})
  window.scrollTo(0,0)
  const parallel=history.filter(e=>e.lane==='wifi').reduce((sum,e)=>
    sum+history.filter(h=>h.lane==='hands'&&h.code!=='Wait').reduce((v,h)=>
      v+Math.max(0,Math.min(78,h.end,e.end)-Math.max(h.start,e.start)),0),0)
  if(camp)share=updateDay(state,score(state),share)
  raceResult(state)
  return parallel+' min of hands-on work overlapped with Wi-Fi transfers.'
}
function render(){
  const {elapsed,scenarioId:id,status}=state
  const {D,U,R}=scenarios[id],left=78-elapsed,busy=active(state),n=missing(state).length
  const playing=status==='playing'
  $('#clock').innerHTML=time(elapsed)+'<small>PM</small>'
  $('#console').className=!playing&&status==='won'?'success':left<=10?'danger':''
  $('#left').textContent=Math.max(0,left)+' min left'
  $('#costs').textContent=`Deploy ${D}m · Upload ${U}m · Record ${R}m`
  $('#best').textContent='Best '+(personal(id)??'—')
  timeline()
  $('#play').hidden=!playing
  $('#result').hidden=playing
  let message
  if(playing){
    if(camp)updateDay(state)
    $('#count').textContent=(6-n)+' / 6'
    $('#points').textContent='+'+bonus(state)+' pts'
    $('#remaining').textContent=n?n+' required '+(n===1?'task':'tasks')+' left':'Ready to submit'
    if(camp){
      const screen=$('main')
      const jump=document.createElement('button')
      const direction=()=>screen.scrollTop>80?'Timeline ↑':'View tasks ↓'
      jump.textContent=direction()
      screen.onscroll=()=>{
        if(jump.textContent!==direction())jump.textContent=direction()
      }
      jump.onclick=() => {
        if(screen.scrollTop>80){screen.scrollTop=0;return}
        screen.scrollTop+=$('#board').getBoundingClientRect().top-$('header').getBoundingClientRect().bottom
      }
      $('#remaining').append(' · ',jump)
    }
    buttons.forEach(row)
    message=busy?(busy.code==='D'?'Deploying':'Uploading')+' · '+(busy.end-elapsed)+' min left. Your hands are free.':
      !elapsed?'Finish the game and get both links online by 6 PM. Tap a task to spend time.':
      !n?'All systems ready. Submit now or squeeze in an extra.':'Wi-Fi free. '+(!event(state,'C')?'Finish the core to unlock deployment.':!event(state,'D')?'Deploy while you work on another task.':!event(state,'R')?'Record the demo to unlock upload.':!event(state,'U')?'Your demo is ready to upload.':'Both links are online.')
    if(left<=10)message=(left<4?'Too late to submit. ':'Save 4 min to submit. ')+(busy?message:'')
    if(camp&&left>10){
      const finish=earliest(state)
      if(!Number.isFinite(finish)) message='No time left for all required tasks. Restart or finish this attempt.'
      else if(!elapsed)message='Start with Finish core. Work during transfers. Save 4 min for Submit.'
      else message+=' Earliest finish '+time(finish)+'.'
    }
  }else message=outcome()
  if(!camp&&playing&&opponent?.scenarioId===id&&!elapsed)message='Friend challenge · Beat '+score(opponent)+' pts. Finish to see both timelines.'
  $('#status').textContent=message
}
function restart(){
  const id=selector.value==='daily'?daily():Number(selector.value)
  state=newGame(id)
  marker=previous[id]
  document.querySelectorAll('.block').forEach(el=>el.remove())
  render()
  window.scrollTo(0,0)
}
selector.onchange=restart
$('#restart').onclick=restart
$('#retry').onclick=()=>{restart();buttons[0].focus({preventScroll:true})}
$('#next').onclick=()=>{selector.value=(state.scenarioId+1)%3;$('#retry').onclick()}
$('#copy').onclick=async()=>{
  const run=state
  const ok=await copy(share)
  if(run!==state)return
  if(ok)$('#copy').textContent='Copied!'
  else{
    const field=$('#result input')
    field.value=share
    field.hidden=false
    field.select()
  }
}
for(const btn of buttons){
  btn.onpointerenter=e=>{if(e.pointerType==='mouse')ghost(btn)}
  btn.onfocus=()=>ghost(btn)
  btn.onblur=btn.onpointerleave=()=>ghost()
}
$('#play').onclick=e=>{
  const btn=e.target.closest('[data-code]')
  if(!btn)return
  const next=step(state,btn.dataset.code)
  if(next===state)return
  state=next
  if(state.status!=='playing'){
    save(state.scenarioId,score(state))
    previous[state.scenarioId]=state.elapsed
  }
  beep(state.status==='won'?880:state.status==='lost'?180:active(state)?510:400)
  render()
}
if(camp)begin(id=>{
  selector.value=id
  $('main').hidden=false
  $('#next').textContent='New hackathon'
  if(new URLSearchParams(location.search).has('daily'))$('#next').textContent='Practice today'
  $('#next').onclick=()=>location.reload()
  restart()
})
else {
  $('main').hidden=false
  if(opponent){selector.value=opponent.scenarioId;restart()}
  else render()
}
