import './camp.css'
import {draw,portrait,spots,shirts} from './room.js'
import {scenarios} from './game.js'
export const camp=!new URLSearchParams(location.search).has('quick')
const $=q=>document.querySelector(q)
import {briefs,challenge} from './briefs.js'
import {movement,setupDesk,deskView,reduced,ceremony,leaderboard,mobileHud} from './hall.js'
import './hall.css'
import './mobile.css'
import {setUpSnacks,refreshSnacks,assist} from './snacks.js'
import {dailySetup,grade,dailyRecord} from './daily.js'
import {board} from './board.js'
import {trophyCase,unlock} from './rewards.js'
import {incidentAt} from './incidents.js'
const surprise=Math.floor(Math.random()*4)
let emergency=null
const situation=()=>incidentAt(surprise,{partner:ally>=0||scout>=0,favor:favorTeam>=0,reviews:reviews===2,crew:community>0})
import {postcard,streak} from './postcard.js'
const answers=[]
let claim=-1
const incidents=[
 ['The projector is down','Help the AV crew fix it','Borrow a monitor to prototype'],
 ['Lunch arrives early','Run the pizza desk','Work through lunch to prototype'],
 ['A team loses its build','Help restore their backup','Use the spare desk to prototype'],
 ['A sponsor drops by','Give a short booth demo','Borrow their dev kit to prototype']
]
const crowd=['Byte Club','Caffeine','Null Pals','Stack Cats','Mint Chip','Soft Serve']
const favors=[
 ['Our tutorial is ten slides long. What would you cut?','Teach one move by playing','Keep the walkthrough optional','That first move got a laugh. We’re in!','The judges went straight to the demo. Nice call.'],
 ['Our demo freezes when the network drops.','Cache a sample level','Show a reconnect button','The offline level saved our presentation.','People finally know how to get back in.'],
 ['We have room for just one more test.','Try two players at once','Try the oldest phone','You found a duplicate award. Fixed!','We trimmed the textures. It runs again!'],
 ['Our pitch runs a minute over.','Open with a live demo','Cut our origin story','They started asking questions right away.','Now we have time to explain the ending.'],
 ['Our sound puzzle is impossible on mute.','Flash the rhythm','Add a practice mode','The visual beat works even in this noisy hall.','Practice helps. We still need a visual cue.'],
 ['Our two laptops are nearly flat.','Share a charger','Move to the power strip','That bought us ten minutes.','We found a spare outlet for both teams.']
]
let favorTeam=-1,favorReply='',talking=false
const chatter=['Start deployment before recording. The transfer keeps running while you talk.','Writing your submission takes ten minutes. Save that for when Wi-Fi is busy.','We’re keeping four minutes free for Submit. The form has a deadline too.','A prototype cuts your chance of getting caught if you bluff about that feature.','Captions have to be ready before you start uploading.','Once deployment starts you can’t add sound or a replay. Pick early!']
const cast=['Pip','Cleo','Jay','Sol']
const guides=[
 ['Welcome to Bitcamp!','You have one day to build a game and submit it by six. Meet your neighbors, impress two mentors and ship a playable demo. I’m Mina, your host.'],
 ['Watch the stage','The big screen shows the time. Only decisions advance the clock. Take as long as you like to read. The strip below the room tracks your day.'],
 ['Meet the other teams','Tap the floor or use WASD / arrows to walk. Tap a desk or press E nearby to talk. Recruit one team as testers for +2 per correct mentor answer.'],
 ['That’s your laptop','Look for the yellow YOU marker. Tap your laptop to return to your current decision. Outfit lets you change your look. Project brief keeps your goal handy.'],
 ['Build and get feedback','Your two builds determine your mentor questions. Watch for sponsors at lunch. Submit with 160 points for a trophy or 190 for the grand prize.'],
 ['Play safe or LARP','At the pitch you can bluff about one missing feature. You’ll see the chances of getting caught. Making a prototype lowers the risk for that feature.'],
 ['Save time to submit','At 4:42 PM, use your laptop to finish and upload. You only bank your points if you ship. I’ll show you the controls when you get there.']
]
const times=['9:00 AM','9:30 AM','10:00 AM','11:30 AM','12:30 PM','1:00 PM','3:00 PM','4:00 PM','4:30 PM','4:42 PM']
const labels=['Check-in','Build','Mentors','Pitch','Ship']
function read(k){try{return localStorage.getItem('bitcamp.'+k)}catch{return null}}
function keep(k,v){try{localStorage.setItem('bitcamp.'+k,v)}catch{}}
const roll=n=>Math.floor(Math.random()*n)
const last=Number(read('run')??-1)
const count=briefs.length
const today=new URLSearchParams(location.search).has('daily')?dailySetup(count):null
let reviews=0,firstHere=null
let run=roll(count*12)
if(run%count===last%count)run=(run+1)%(count*12)
if(today)run=today.run
let current=briefs[run%count]
let {title,goal,features}=current
const incident=incidents[Math.floor(run/count)%4],network=Math.floor(run/(count*4))
const brand=['MicroSocks','Goggle','Pear Inc.','Noodle AI','GitTub','Amazoom'][today?.brand??roll(6)]
const keys=today?.keys??[roll(4),roll(4)]
let motion,ally=-1,reply='',firstPassed=false,arrived=0
let scout=-1,mentorPhase=0,entered=0
const visitors=[
 {name:'Noor',side:1,who:{skin:2,hair:1,shirt:1,gear:1}},
 {name:'Jules',side:-1,who:{skin:3,hair:2,shirt:4,gear:2}}
]
const review=()=>challenge(current,built,firstPassed,community,prototype,keys[built.length-1],ally>=0)
let avatar={skin:0,hair:0,shirt:0,gear:2,sticker:0}
try{
 const data=JSON.parse(read('avatar'))
 for(const [k,n] of Object.entries({skin:4,hair:5,shirt:8,gear:4,sticker:3}))
 if(Number.isInteger(data[k])&&data[k]>=0&&data[k]<n)avatar[k]=data[k]
}catch{}
const host={skin:1,hair:1,shirt:4,gear:0}
let mode=read('tour')?'day':'tour',page=0,phase=0,tick=0,team=0,start,clock,inspect=false
let built=[],prototype=-1,feedback='',pitch=0,mentors=0,community=0,shipping=false
const buildPoints=()=>built.reduce((n,i)=>n+[8,9,12,14][i],0)
const total=()=>buildPoints()+mentors+community+pitch+(emergency??0)
const btn=(id,text,cls='')=>`<button data-do="${id}" class="${cls}">${text}</button>`
const next=(text='Continue →')=>btn('next',text,'go')
const row=(id,title,text)=>btn(id,`${title}<small>${text}</small>`,'pick')
const hero=(name,role,who=host)=>{
  $('#panel').innerHTML=`<div class="speaker"><canvas width="32" height="34"></canvas><div><b>${name}</b><small>${role}</small></div></div><div id="talk"></div>`
  portrait($('.speaker canvas'),who)
}
const talk=(heading,body,options)=>$('#talk').innerHTML=`<h2>${heading}</h2><p>${body}</p><div class="choices">${options}</div>`
function paint(){
 const focus=mode==='tour'&&page===1?-1:mode==='tour'&&page===2?1:mode==='team'?team+1:0
 const progress=reduced?1:Math.min(1,(performance.now()-arrived)/1750)
 const mentor=phase===3||phase===6?{...visitors[phase===3?0:1],progress:reduced?1:Math.min(1,(performance.now()-entered)/950)}:null
 draw($('#room'),avatar,clock||times[phase],focus,tick,mentor,motion?.pos,phase===4?{name:brand,progress}:null)
}
function editor(){
 hero(cast[avatar.skin],'PLAYER 01',avatar)
 const traits={hair:['Crop','Buns','Curls','Fringe','Long'],gear:['None','Glasses','Headset','Cap']}
 if(read('badge0'))traits.sticker=read('badge2')?['Star','Heart','Bolt']:['Star','Heart']
 talk(phase?'Change outfit':'Choose your player','',`<div class="cast">${cast.map((name,i)=>btn('skin'+i,'<canvas width="32" height="34"></canvas>'+name,avatar.skin===i?'chosen':'')).join('')}</div>`+
 Object.entries(traits).map(([k,values])=>`<div class="trait">${k} ${btn(k,values[avatar[k]]+'  ›')}</div>`).join('')+
 `<div class="trait">Hoodie <div class="swatch">${shirts.map((c,i)=>i>=6&&!read('badge'+(i===6?1:3))?'':`<button aria-label="Hoodie ${['coral','mint','gold','violet','blue','pink','ice','midnight'][i]}" class="${avatar.shirt===i?'chosen':''}" data-do="shirt${i}" style="--sw:${c}"></button>`).join('')}</div></div>`+
 (phase?btn('back','Done','go'):next('Check in →')))
 document.querySelectorAll('.cast canvas').forEach((el,i)=>portrait(el,{...avatar,skin:i,hair:i,shirt:i,gear:[2,0,1,3][i]}))
}
function panel(){
 $('#panel').scrollTop=0
 $('#panel').classList.toggle('review',mode==='day'&&(phase===3||phase===6))
 const inside=mode==='day'&&(phase===2||phase===5)
 document.body.classList.toggle('building',inside)
 if(inside||shipping)motion.sit()
 if((phase===3||phase===6)&&phase!==mentorPhase){
   mentorPhase=phase
   entered=performance.now()
   const walk=()=>{
     if(phase!==mentorPhase)return
     paint()
     if(performance.now()-entered<960)requestAnimationFrame(walk)
   }
   if(!reduced)requestAnimationFrame(walk)
 }
 if(phase===4&&!arrived){
   arrived=performance.now()
   const animate=()=>{paint();if(phase===4&&performance.now()-arrived<1800)requestAnimationFrame(animate)}
   if(!reduced)requestAnimationFrame(animate)
 }
 const stage=[0,0,1,2,2,2,2,3,3,4][phase]
 $('#stages').innerHTML=labels.map((l,i)=>`<span class="${i===stage?'now':i<stage?'past':''}">${l}</span>`).join('')
 $('#watch').textContent=clock||times[phase]
 $('#bank').textContent=total()+' pts'
 paint()
 deskView(inside||shipping,avatar)
 refreshSnacks(phase)
 if(shipping)return
 if(!reduced)$('#panel').animate([{opacity:.6,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:190})
 if(mode==='scores'){
   $('#panel').innerHTML='<div id="talk">'+leaderboard()+btn('back','Back to laptop','go')+'</div>'
   board($('#talk'))
   $('#talk').prepend(Object.assign(document.createElement('div'),{innerHTML:trophyCase(read)}))
   return
 }
 hero('Mina','EVENT HOST')
 if(mode==='tour'){
   talk(...guides[page],`<div class="dots">${guides.map((_,i)=>`<i class="${page===i?'lit':''}"></i>`).join('')} ${page+1} / 7</div>`+
    btn('guide',page===6?'Got it →':'Next →','go')+`<div class="between">${page?btn('prev','← Back'):''}${btn('skip','Skip tour')}</div>`)
   return
 }
 if(mode==='team'){
   hero(crowd[team],'TEAM '+(team+1),{skin:(team*2+1)%4,hair:(team+1)%5,shirt:(team*5+4)%6,gear:(team*3+2)%4})
   const dialog=favors[team]
   if(talking)return talk('Can we ask you something?',dialog[0],btn('favor0',dialog[1])+btn('favor1',dialog[2])+btn('cancelTalk','Maybe later'))
   const tips=['Want us to check the tricky cases?','We can time a test run for you.','We can check what happens offline.','Can we try your prototype?','We test with sound off.','We’ll try to break your demo.']
   return talk('Hey, '+cast[avatar.skin]+'!',reply||(favorTeam===team?favorReply:tips[team]),btn('advice','Any tips for shipping?')+
     (favorTeam<0&&phase<7?btn('favor','What are you working on?'):'')+
     (ally<0&&scout<0&&phase<7?row('recruit','Recruit testers','+2 per future correct answer')+row('scout','Rehearse the pitch','Cut inspection risk by 5 percentage points instead'):btn('chat','Discuss '+title))+
     btn('cycle','Next team →')+btn('back','Back to laptop','go'))
 }
 if(mode==='brief'||phase===1&&mode==='day'){
   return talk(title,goal+'<br><br><b>Connection</b> · '+scenarios[network].name+'<br><b>Built</b> · '+(built.map(i=>features[i]).join(', ')||'Nothing yet')+(prototype>=0?'<br><b>Prototype</b> · '+features[prototype]:''),
     mode==='brief'?btn('back','Back to laptop','go'):next('Start building →')+(today?'<small>Daily / 100 · 60 sprint, 20 reviews, 10 for 22+ build points, 10 for a safe or successful pitch. First finish counts, even a miss.</small>':btn('catalog','Choose another brief')))
 }
 if(mode==='catalog'){
   return talk('Brief library','Choose one of '+count+' projects before your first build.',
     '<select id="library" aria-label="Project">'+briefs.map((b,i)=>'<option value="'+i+'" '+(b===current?'selected':'')+'>'+b.title+'</option>').join('')+'</select>'+btn('choose','Use this brief','go')+btn('back','Cancel'))
 }
 if(mode==='look'||!phase)return editor()
 if(feedback)return talk(phase===7?'Pitch verdict':'Mentor notes',feedback,next(phase===7?'Prepare submission →':'Continue →'))
 if(phase===2||phase===5){
   hero(cast[avatar.skin],title+' · '+times[phase]+' · '+total()+' pts',avatar)
   const effects=['Reliable · 20% bluff risk','Standard · 30% bluff risk','Advanced · 40% bluff risk','Ambitious · 50% bluff risk']
   return talk('Build session '+(built.length+1),goal+'<br>Pick one feature to demo. The risk applies if you skip it and bluff later.<br><b>Desk break</b> · Tap food for a clue or a drink to protect half your points.',
     features.map((f,i)=>built.includes(i)?'':row('build'+i,f+' · +'+[8,9,12,14][i]+' pts',effects[i]+(prototype===i?' · +4 on review':''))).join('')+btn('leave','Step away from laptop'))
 }
 if(phase===3||phase===6){
   const round=phase===3?0:1
   const visitor=visitors[round]
   hero(visitor.name,'REVIEW '+(round+1)+' / 2 · '+title,visitor.who)
   const q=review()
   const aid=assist(round)
   const skip=aid==='food'?q.answers.indexOf(current.cases[built.at(-1)][6]):-1
   const protection=aid==='drink'?' · '+Math.ceil(q.points/2)+' pts protected':aid==='food'?' · Snack clue active':''
   const prompt=(favorTeam>=0?crowd[favorTeam]+' told me you helped them. ':round?'Last test before the pitch. ':'I’m trying your demo. ')+'Can you <b>'+q.objective+'</b>? Pick one change.'
   const details=q.notes.length?'<details><summary>Review bonus · '+q.points+' pts'+protection+'</summary>'+q.notes.join(' ')+'</details>':'<br><b>+'+q.points+' pts'+protection+'</b>'
   talk(q.feature+' · '+q.incident,prompt,q.answers.map((answer,i)=>
     '<button data-do="answer'+i+'" '+(i===skip?'disabled':'')+'><b>'+'ABCD'[i]+'</b><span>'+answer+'</span></button>').join(''))
   $('#talk p').insertAdjacentHTML('afterend',details)
   return
 }
 if(phase===4){
   hero(brand,'SPONSOR VISIT',{skin:1,hair:2,shirt:2,gear:2})
   if(inspect)return talk('Pick a prototype','This stays unfinished unless you build it later. Bluffing about it carries half the usual risk.',features.map((f,i)=>built.includes(i)?'':btn('proto'+i,f)).join('')+btn('cancel','← Back'))
   return talk(incident[0],brand+' just walked in. Help the crew for +5 and +2 on review, or prototype a feature. Build it later for +4 on review or keep it for a safer bluff.',row('help',incident[1],'+5 community points')+row('inspect',incident[2],'Half inspection risk on one feature'))
 }
 if(phase===7){
   hero('Ira','PITCH JUDGE',{skin:3,hair:4,shirt:5,gear:1})
   return talk('What’s in your demo?',built.map(i=>features[i]).join(' and ')+' work. Show just those or LARP one missing feature.',row('safe','Play it safe','Guaranteed +6 points')+features.map((f,i)=>built.includes(i)?'':row('risk'+i,'LARP · '+f,`+${reward(i)} pts or −18 if caught · ${odds(i)}% risk`)).join(''))
 }
 if(phase===8){
   if(!today&&emergency===null){
     const issue=situation()
     return talk(issue.title,issue.body+' '+issue.clue,row('resolve',issue.action,'+8 if ready, otherwise −4')+next('Keep your plan · Open laptop →'))
   }
   return talk('The final sprint',(emergency===null?'':emergency>0?'You pulled it off! +8 points.<br>':'That cost you 4 points.<br>')+
     title+' · '+total()+' pts pending.<br>Finish the core first. You have 78 minutes on '+scenarios[network].name+'.',next('Open laptop →'))
 }
}
function odds(i){return [20,30,40,50][i]/(prototype===i?2:1)-(scout>=0?5:0)}
function reward(i){return [13,18,24,32][i]}

function visit(i){
 talking=false
 mode=i?'team':'day'
 if(i)team=i-1
 reply=''
 motion.go(i)
 panel()
}
function action(id){
 const i=Number(id.at(-1))
 if(id==='prev')page--
 else if(id==='guide'&&page<6)page++
 else if(id==='skip'||id==='guide'){mode='day';keep('tour','done')}
 else if(id==='back')return visit(0)
 else if(id==='leave'){mode='brief';motion.go(5)}
 else if(id==='catalog')mode='catalog'
 else if(id==='resolve')emergency=situation().points
 else if(id==='choose'){
   const choice=Number($('#library').value)
   run=run-run%count+choice
   current=briefs[choice]
   ;({title,goal,features}=current)
   keep('run',run)
   mode='day'
 }
 else if(id==='cycle')return visit((team+1)%6+1)
 else if(id==='favor')talking=true
 else if(id==='cancelTalk')talking=false
 else if(id.startsWith('favor')){
   talking=false
   favorTeam=team
   reply=favorReply=favors[team][3+i]
 }
 else if(id==='advice')reply=chatter[team]
 else if(id==='recruit'){ally=team;reply=crowd[team]+' joined as testers. Each correct review from now on gets +2 points.'}
 else if(id==='scout'){scout=team;reply=crowd[team]+' will rehearse your pitch. Inspection risk drops by five percentage points. You picked rehearsal instead of testers.'}
 else if(id==='chat'){
   const feature=built[team%built.length]
   const claim=features.findIndex((_,i)=>!built.includes(i))
   const feedback=[
     'We tried '+features[feature]+'. What if this happens? '+current.cases[feature]?.[1]+'.',
     'If I had to show one feature, I’d demo '+features[feature]+' first. Show us the problem before the fix.',
     'The judges could ask to see '+features[claim]+'. Your inspection risk is '+odds(claim)+'%.',
     'Try to '+current.cases[feature]?.[3]+'. That’s what we would test.',
     'Our favorite is '+features[feature]+'. Can a player understand it with the sound off?',
     'We’re planning for '+scenarios[network].name+'. Save '+scenarios[network].U+' minutes for upload and four for the form.'
   ]
   reply=built.length?feedback[team]:'Come back after your first build. We’ll try it together.'
 }
 else if(id.startsWith('skin'))avatar={skin:i,hair:i,shirt:i,gear:[2,0,1,3][i]}
 else if(id.startsWith('shirt'))avatar.shirt=i
 else if(id==='sticker')avatar.sticker=((avatar.sticker||0)+1)%(read('badge2')?3:2)
 else if(id==='gear'||id==='hair')avatar[id]=(avatar[id]+1)%(id==='gear'?4:5)
 else if(id==='next'){
   if(!phase&&!today)keep('run',run)
   phase++
   feedback=''
 }else if(id.startsWith('build')){built.push(i);phase++}
 else if(id.startsWith('answer')){
   const round=phase===3?0:1
   const q=review()
   const correct=i===keys[round]
   answers[round]=i
   if(!round)firstPassed=correct
   if(correct)reviews++
   const earned=correct?q.points:assist(round)==='drink'?Math.ceil(q.points/2):0
   mentors+=earned
   feedback=(correct?'Great call! +'+earned+' pts.':earned?'Your drink saved '+earned+' pts.':'No points this time.')+
     '<br><br>'+(correct?'':'You chose “'+q.answers[i]+'”.<br>')+'I’d pick <b>“'+q.good+'”</b> because we need to '+q.objective+'.'
 }else if(id==='help'){community=5;phase++}
 else if(id==='inspect')inspect=true
 else if(id==='cancel')inspect=false
 else if(id.startsWith('proto')){prototype=i;phase++}
 else if(id==='safe'){
   pitch=6
   feedback='The judges liked your working demo. +6 points.'
 }else if(id.startsWith('risk')){
   claim=i
   const caught=(today?.checks[i]??roll(100))<odds(i)
   pitch=caught?-18:reward(i)
   feedback=caught?'The judges asked for a live demo of “'+features[i]+'”. Your bluff cost 18 points.':'No live check on “'+features[i]+'”. The judges bought it! +'+pitch+' points.'
 }
 keep('avatar',JSON.stringify(avatar))
 if(phase===9){
   shipping=true
   document.body.classList.add('shipping')
   $('#tour').textContent='Sprint help'
   $('#map').inert=true
   panel()
   const summary=document.createElement('section')
   summary.id='projectSummary'
   summary.innerHTML='<b>'+title+' · '+total()+' pts pending</b><p>'+built.map(i=>features[i]).join(' + ')+'</p><p>'+scenarios[network].name+' · Submit by 6 PM</p>'
   $('main header').append(summary,$('#tour'))
   start(network)
   if(!read('sprint'))sprintHelp()
   return
 }
 panel()
}
const lessons=[
 ['#clock','The clock starts at 4:42 PM. Time passes only when you act. Finish by 6 PM, including Submit.'],
 ['#timeline','Blue shows your hands. Orange shows Wi-Fi. Start a transfer, then do a blue task at the same time. Stripes show work still to go.'],
 ['#must','Finish every required task. Start with Finish core. Each row shows its cost and when it ends or what unlocks it.'],
 ['#extras','Extras earn points. Deploy cuts unused game extras. Upload locks captions. A crossed-out task is gone.'],
 ['footer','Wait finishes an active transfer. Use it only if you have nothing useful to do. Save four minutes and press Submit yourself.']
]
function sprintHelp(index=0){
 document.querySelector('.spotlight')?.classList.remove('spotlight')
 $('#lesson')?.remove()
 if(index===lessons.length){
   keep('sprint','done')
   $('main').scrollTop=0
   return
 }
 const [target,tip]=lessons[index]
 const el=$(target)
 el.classList.add('spotlight')
 const help=document.createElement('div')
 help.id='lesson'
 help.innerHTML=`<span>${index+1}/5 · ${tip}</span><button>Skip</button><button>Next →</button>`
 document.body.append(help)
 help.querySelector('button').onclick=()=>sprintHelp(5)
 help.lastChild.onclick=()=>sprintHelp(index+1)
 help.lastChild.focus({preventScroll:true})
 el.scrollIntoView({block:'center'})
 if(el.getBoundingClientRect().top<help.offsetHeight)help.className='bottom'
}
export function begin(launch){
 start=launch
 setupDesk()
 setUpSnacks()
 const dailyLink=document.createElement('a')
 dailyLink.href=today?'./':'?daily'
 dailyLink.textContent=today?'Free play':'Daily'
 $('.tools').prepend(dailyLink)
 mobileHud()
 if(today){
   $('.location span').textContent='Daily · '+today.date.slice(5)
   const previous=read('daily.'+today.date)
   if(previous!==null) $('.location span').textContent='Practice · '+previous
 }
 motion=movement(()=>!shipping&&!document.body.classList.contains('building')&&mode!=='tour',visit,paint)
 
 document.body.classList.add('bitcamp')
 $('#camp').hidden=false
 $('#tour').onclick=()=>{
   if(shipping){
     sprintHelp()
   }else{mode='tour';page=0;panel()}
 }
 $('#panel').onclick=e=>{
   const button=e.target.closest('[data-do]')
   if(!button||shipping)return
   action(button.dataset.do)
   if(!shipping&&e.detail===0)$('#panel button')?.focus()
 }
 $('#dock').onclick=e=>{
   if(!e.target.matches('button'))return
   if(e.target.id==='laptop')return visit(0)
   if(e.target.id==='teams')return visit(team+1)
   if(e.target.id==='scores'){mode='scores';return panel()}
   mode=e.target.id==='brief'?'brief':'look'
   panel()
 }
 spots.forEach(([x,y],i)=>{
   const el=document.createElement('button')
   el.style.left=x/4+'%'
   el.style.top=y/255*100+'%'
   el.setAttribute('aria-label',i?'Talk to '+crowd[i-1]:'Your laptop')
   el.onclick=()=>visit(i)
   $('#map').append(el)
 })
 panel()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{
   if(!document.hidden&&!document.body.classList.contains('atDesk')){tick++;paint()}
 },240)
}
export function updateDay(state,points,share){
 const minutes=1002+state.elapsed
 clock=(Math.floor(minutes/60)%12)+':'+String(minutes%60).padStart(2,'0')+' PM'
 $('#watch').textContent=clock
 if(!state.elapsed||state.status!=='playing')$('main').scrollTop=0
 refreshSnacks(9,state)
 $('#tour').hidden=state.status!=='playing'
 $('#projectSummary b').textContent=clock+' · '+title+' · '+(points?points+total()+' pts':total()+' pts pending')
 $('#awards').replaceChildren()
 $('#confetti')?.remove()
 if(state.status==='playing')return
 $('#lesson')?.remove()
 $('.spotlight')?.classList.remove('spotlight')
 const final=points===null?0:points+total()
 const best=Math.max(Number(read('best'))||0,final)
 keep('best',best)
 if(points)ceremony(cast[avatar.skin],title,final,avatar,!today)
 $('#dayScore').innerHTML=`<b>Bitcamp · ${title} · ${final} pts</b><p>Build ${buildPoints()} · Mentors ${mentors} · Community ${community} · Pitch ${pitch} · Shipping ${points??0}</p><p>${points===null?'Retry to bank your day points.':'Personal best · '+best+' pts'}</p>`
 if(emergency!==null)$('#dayScore').append('Emergency · '+emergency+' pts')
 if(points){
   const items=unlock(read,keep,reviews,state.elapsed,final)
   if(items.length)$('#dayScore').insertAdjacentHTML('beforeend','<p><b>New in Outfit · '+items.join(', ')+'</b></p>')
 }
 if(today){
   const dailyScore=grade(points,state.scenarioId,reviews,buildPoints(),pitch)
   const result=points?dailyScore+'/100':'Miss'
   let record
   try{record=dailyRecord(today.date,result,localStorage)}
   catch{record={first:firstHere??result,practice:firstHere!==null}}
   firstHere=record.first
   const label=record.practice?'Practice':'Daily'
   const summary=document.createElement('p')
   summary.className='dailyResult'
   summary.textContent=label+' · '+today.date+' · '+result+(record.practice?' · First result '+record.first:'')+
     (points?' · Sprint '+grade(points,state.scenarioId,0,0,0)+'/60 · Reviews '+reviews*10+'/20 · Build '+(buildPoints()>=22?10:0)+'/10 · Pitch '+(pitch>=6?10:0)+'/10':'')
   $('#dayScore').prepend(summary)
   postcard($('#dayScore'),{date:today.date,label,result,reviews,days:streak(today.date,read),shipped:!!points})
   board($('#dayScore'),record.practice?null:{date:today.date,built,answers,choice:claim,prototype,partner:scout>=0?'pitch':ally>=0?'test':'none',moves:state.history.map(e=>e.code)})
   return ['SHIPPD',label,today.date,result,reviews+'/2 reviews',points?'Shipped':'Missed',location.origin+location.pathname+'?daily'].join(' · ')
 }
 return 'Bitcamp · '+title+' · '+final+' total pts · '+share
}
