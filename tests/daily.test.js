import {dailySetup,grade,dailyRecord} from '../src/daily.js'
import test from 'node:test'
import assert from 'node:assert/strict'
test('same IST day shares every roll and brief, even across UTC midnight',()=>{
 const t=Date.parse('2026-12-21T18:30:00Z')
 const d=dailySetup(51,t)
 assert.equal(d.date,'2026-12-22')
 assert.deepEqual(d,dailySetup(51,t+86399999))
 assert.notEqual(d.run%51,dailySetup(51,t-1).run%51)
 assert.equal(new Set(Array.from({length:51},(_,i)=>dailySetup(51,t+86400000*i).run%51)).size,51)
})
test('every connection can reach 100, misses earn zero',()=>{
 ;[130,126,123].forEach((n,i)=>assert.equal(grade(n,i,2,22,6),100))
 assert.equal(grade(null,0,2,26,32),0)
 assert.equal(grade(115,0,0,21,-18),15)
})
test('a practice win cannot replace a first miss',()=>{
 const m=new Map()
 const store={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}
 assert.equal(dailyRecord('day','Miss',store).practice,false)
 assert.deepEqual(dailyRecord('day','100',store),{first:'Miss',practice:true})
})
