import test from 'node:test'
import assert from 'node:assert/strict'
import {briefs,challenge} from '../src/briefs.js'
test('every project and build choice has a playable mentor round',()=>{
 assert.ok(briefs.length>=50)
 assert.equal(new Set(briefs.map(b=>b.title)).size,briefs.length)
 for(const b of briefs){
   assert.equal(b.cases.length,4,b.title)
   assert.equal(new Set(b.features).size,4)
   for(const [i,c] of b.cases.entries()){
     assert.equal(c.length,7,b.title)
     assert(c.every(Boolean))
     for(const index of [0,1,2,3]){
       const q=challenge(b,[i],false,false,-1,index,false)
       assert.equal(q.answers[index],c[2])
       assert.equal(new Set(q.answers).size,4,c[0])
       assert.equal(q.feature,c[0])
       assert.match(q.question,/\?$/)
       assert(q.question.length>=50&&q.question.length<200,q.question)
       assert.equal(q.points,10)
       for(let j=0;j<4;j++)if(i!==j){
         const later=challenge(b,[i,j],true,false,j,index,true)
         assert.equal(later.points,18)
         assert.equal(later.feature,b.features[j])
         assert.equal(challenge(b,[i,j],false,true,-1,index,false).points,15)
       }
     }
   }
 }
})
