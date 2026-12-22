export const scenarios = [
  {name:'Campus Wi-Fi', D:18, U:20, R:12},
  {name:'Slow upload', D:12, U:26, R:12},
  {name:'Build queue', D:24, U:14, R:16}
]
export const deadline = 78
export const tasks = {
  C:['Finish core',26], D:['Deploy game',0,'C'], R:['Record demo',0,'C'],
  U:['Upload demo',0,'R'], T:['Test live link',6,'D'], W:['Write Devpost copy',10],
  F:['Add sound cues',6,'C',9,'D'], S:['Build replay view',10,'C',15,'D'],
  A:['Caption demo',6,'R',10,'U'], H:['Draw thumbnail',8,'',11],
  Wait:['Wait for Wi-Fi'], B:['Submit',4,'CDRUTW']
}
export function newGame(scenarioId=0) {
  if (!Number.isInteger(scenarioId) || !scenarios[scenarioId]) throw RangeError('Unknown scenario')
  return {scenarioId,elapsed:0,history:[],status:'playing'}
}
export const event = (s,c)=>s.history.find(e=>e.code===c)
export const active = s=>s.history.find(e=>e.end>s.elapsed)
export const missing = (s,time=s.elapsed)=>[...'CDRUTW'].filter(c=>!(event(s,c)?.end<=time))
export const cost = (s,c)=>c==='Wait' ? (active(s)?.end??s.elapsed)-s.elapsed :
  scenarios[s.scenarioId][c] ?? tasks[c][1]
export function lock(s,c) {
  if (s.status!=='playing' || typeof c!=='string' || !Object.hasOwn(tasks,c)) return 'Unavailable'
  if (c==='Wait') return active(s)?'':'Wi-Fi idle'
  if (event(s,c)) return 'Started'
  const [,,needs='',,freeze]=tasks[c]
  if (freeze && event(s,freeze)) return freeze==='D'?'Cut from build':'Video locked'
  if (c==='B') return missing(s).length?'Tasks left':''
  if (needs && !(event(s,needs)?.end<=s.elapsed))
    return {C:'Needs core',R:'Needs demo',D:'Needs deploy'}[needs]
  if ((c==='D'||c==='U') && active(s)) return 'Wi-Fi busy'
  return ''
}
export const available=(s,c)=>!lock(s,c)
export function step(s,code) {
  if (!available(s,code)) return s
  const start=s.elapsed, end=start+cost(s,code)
  const lane=code==='D'||code==='U'?'wifi':'hands'
  const elapsed=lane==='wifi'?start:end
  const status=code==='B' && elapsed<=deadline?'won':elapsed>=deadline?'lost':'playing'
  return {...s,elapsed,status,history:[...s.history,{code,lane,start,end}]}
}
export const preview=(s,c)=>available(s,c)?step(s,c).history.at(-1):null
export const bonus=s=>s.history.reduce((sum,e)=>sum+(tasks[e.code][3]||0),0)
export const score=s=>s.status==='won'?100+bonus(s)+deadline-s.elapsed:null
export const daily=(now=Date.now())=>Math.floor((now+19800000)/86400000)%3

// Only required work and waits can improve the earliest possible finish.
export function earliest(s){
  if(s.status==='won')return s.elapsed
  if(s.status==='lost'||s.elapsed>deadline-4)return Infinity
  if(available(s,'B'))return s.elapsed+4
  let finish=Infinity
  for(const action of [...missing(s),'Wait']){
    const next=step(s,action)
    if(next!==s)finish=Math.min(finish,earliest(next))
  }
  return finish
}
