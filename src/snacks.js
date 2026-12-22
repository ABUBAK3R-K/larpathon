// Desk items never modify the scheduler. A break is optional once per build.
const foods=['Pizza','Cookie','Sandwich']
const drinks=['Diet Coke','Monster','Red Bull']
const breaks=new Map()
const $=q=>document.querySelector(q)
let round=0,sprint,snack=0,drink=0
export function assist(n){return breaks.get(n)}
const svg=content=>'<svg viewBox="0 0 80 100" aria-hidden="true">'+content+'</svg>'
function can(i){
 const color=['#ece9e7','#282333','#4156b5'][i]
 const label=['#d1333d','#9df052','#ffdc56'][i]
 return svg(`<path fill="#2e1d34" d="M17 10h46v8h4v73h-4v5H17v-5h-4V18h4z"/>
 <path fill="${color}" d="M20 14h40v6h4v68h-4v5H20v-5h-4V20h4z"/>
 <path fill="#afb3c2" d="M19 12h42v6H19zM18 87h44v5H18z"/>
 <path fill="white" opacity=".45" d="M20 21h5v63h-5zM20 13h37v2H20z"/>
 <path fill="#241533" opacity=".24" d="M55 21h9v65h-9z"/>
 <g fill="${label}" text-anchor="middle" font-family="monospace" font-size="14" font-weight="900">${i===1?'<path d="M23 35l8 5 5 27-5-4zM35 32l8 6 1 35-5-8zM47 36l9-4-6 30-4 6z"/>':'<text x="40" y="49">'+(i?'RED':'Diet')+'</text><text x="40" y="63">'+(i?'BULL':'Coke')+'</text>'}</g>`)
}
function plate(i){
 const art=[
 '<path fill="#ffcc58" d="M8 42L39 85 71 42 52 33H25Z"/><path fill="#ce6a35" d="M7 42l17-11h30l18 11-4 9-17-8H27L12 51Z"/><path fill="#d6483b" d="M26 49h9v9h-9zM45 47h10v10H45zM36 63h8v8h-8z"/>',
 '<path fill="#bc642e" d="M14 49l11-15h30l11 15v20L50 81H29L14 69z"/><path fill="#f6b759" d="M14 48l13-15h26l13 15v15L52 74H28L14 63z"/><path fill="#653541" d="M25 45h8v8h-8zM41 53h6v6h-6zM49 38h7v7h-7zM30 64h8v6h-8zM53 59h6v6h-6z"/>',
 '<path fill="#d57b40" d="M11 52h58v17L40 82 11 69Z"/><path fill="#66b34a" d="M9 49h62v13L40 76 9 62Z"/><path fill="#ee6150" d="M14 48h52v10L40 70 14 58Z"/><path fill="#ffd488" d="M9 48l31-17 31 17-31 18z"/>'
 ]
 return svg('<ellipse cx="40" cy="62" rx="39" ry="31" fill="#362841"/><ellipse cx="40" cy="59" rx="37" ry="29" fill="#fff4d5"/><ellipse cx="40" cy="59" rx="31" ry="23" fill="#d7c8be"/>'+art[i])
}
function display(){
 for(const [id,icon,name] of [['food',plate(snack),foods[snack]],['drink',can(drink),drinks[drink]]]){
   const item=$('#'+id)
   item.innerHTML=icon+'<span>'+name+'</span>'
   item.setAttribute('aria-label','Choose '+(id==='food'?'food':'drink')+' · '+name)
 }
}
function open(food){
 const dialog=$('#breakMenu')
 const names=food?foods:drinks
 let description=food?'Eat before the review to rule out one weak answer.':'Take a sip to keep half the points if your next answer misses.'
 if(sprint)description=food?'Take a bite for a task suggestion.':'Take a sip to check your remaining time budget.'
 else if(assist(round))description='You already took a break this session. '+(assist(round)==='food'?'One answer will be ruled out.':'Half points protected.')
 const used=!sprint&&assist(round)
 dialog.innerHTML='<h2>'+(food?'Snack break':'Grab a drink')+'</h2><p>'+description+'</p><div>'+names.map((n,i)=>'<button '+(used?'disabled':'')+' data-item="'+i+'">'+(food?plate(i):can(i))+n+'</button>').join('')+'</div><p>Time stays still. '+(sprint?'':'One snack or drink per build.')+'</p><button id="closeMenu">Back to laptop</button>'
 dialog.showModal()
 dialog.onclick=e=>{
   const b=e.target.closest('button')
   if(!b)return
   if(b.id==='closeMenu'){dialog.close();return}
   const i=Number(b.dataset.item)
   if(food)snack=i
   else drink=i
   display()
   let msg
   if(sprint){
     const has=c=>sprint.history.some(h=>h.code===c)
     const busy=sprint.history.some(h=>h.end>sprint.elapsed)
     const todo=!has('C')?'Finish core first.':!has('D')&&!busy?'Deploy as soon as your game extras are ready.':!has('R')?'Record the demo while deployment runs.':!has('U')&&!busy?'Upload after adding any captions.':!has('W')?'Write your copy during a transfer.':!has('T')?'Test the link once the game is live.':busy?'Wait for the last transfer.':'All set. Submit now!'
     msg=food?todo:sprint.elapsed>74?'Too late to submit. Try a faster route.':(74-sprint.elapsed)+' minutes left for work before Submit.'
   }else{
     breaks.set(round,food?'food':'drink')
     msg=food?'Snack bonus · One weak answer removed next round.':'Drink bonus · Half points protected next round.'
   }
   dialog.close()
   const item=$(food?'#food':'#drink')
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)item.animate([{transform:'none'},{transform:'translateY(-18px) rotate(-15deg)'},{transform:'none'}],{duration:430})
   $('#breakNote').textContent=names[i]+' · '+msg
 }
}
export function setUpSnacks(){
 document.body.insertAdjacentHTML('beforeend','<button id="food" class="treat"></button><button id="drink" class="treat"></button><dialog id="breakMenu"></dialog><div id="breakNote" role="status"></div>')
 display()
 $('#food').onclick=()=>open(true)
 $('#drink').onclick=()=>open(false)
}
export function refreshSnacks(phase,state){
 round=phase===2?0:1
 sprint=state
 $('#breakNote').textContent=!state&&assist(round)?(assist(round)==='food'?'Snack ready · One answer removed':'Drink ready · Half points protected'):''
 for(const el of document.querySelectorAll('.treat'))el.hidden=!!state&&state.status!=='playing'
}
