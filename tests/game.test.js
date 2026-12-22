import test from 'node:test'
import {earliest} from '../src/game.js'
import assert from 'node:assert/strict'
import {newGame,active,step,score,preview,tasks,daily} from '../src/game.js'
const run=(route,id=0)=>[...route].reduce((s,k)=>{
  const c=k==='-'?'Wait':k
  const next=step(s,c)
  assert.notEqual(next,s,c)
  assert.deepEqual(next.history.at(-1),preview(s,c))
  return next
},newGame(id))
for(const [id,route,end,points,waits] of [
  [0,'CFDRAUTWHB',78,130,[]],[1,'CSDRUTWH-B',78,126,[2]],
  [2,'CDRWAUTHB',76,123,[]],[0,'CDR-UTW-B',68,110,[6,4]],
  [0,'CRDW-UTH-B',80,null,[8,6]],[0,'CDRAUTW-B',68,120,[4]]
]) test(route,()=>{
  const s=run(route,id)
  assert.equal(s.elapsed,end)
  assert.equal(score(s),points)
  assert.equal(s.status,points?'won':'lost')
  assert.deepEqual(s.history.filter(e=>e.code==='Wait').map(e=>e.end-e.start),waits)
  assert.equal(step(s,'H'),s)
})
test('locks, parallel progression, restart and deadline',()=>{
  assert.equal(run('CD').elapsed,26)
  assert.equal(active(run('CDR')).end,44)
  assert.equal(run('CDR').elapsed,38)
  for(const [seq,codes] of [['',['Wait','B','R','x']],['CDR',['T','F','S','U','C','D']],['CRUWH',['A','W','H','D']]]){
    const s=run(seq)
    for(const c of codes) assert.equal(step(s,c),s)
  }
  const late=run('CRDW-UTH-')
  assert.equal(late.elapsed,76)
  const missed=run('CFSRWHA')
  assert.equal(missed.elapsed,78)
  assert.equal(missed.status,'lost')
  assert.deepEqual(newGame(missed.scenarioId).history,[])
  assert.equal(daily(66600000),1)
})
test('finish forecast includes submission and detects impossible schedules',()=>{
  assert.equal(earliest(newGame()),68)
  assert.equal(earliest(run('CFDRAUTWH')),78)
  assert.equal(earliest(run('CRDW-UTH-')),Infinity)
})
test('maximum attainable scores',()=>{
  function best(s){
    if(s.status!=='playing') return score(s)??0
    let max=0
    for(const c of Object.keys(tasks)){
      const next=step(s,c)
      if(next!==s) max=Math.max(max,best(next))
    }
    return max
  }
  assert.deepEqual([0,1,2].map(i=>best(newGame(i))),[130,126,123])
})
