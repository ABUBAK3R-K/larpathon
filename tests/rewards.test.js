import test from 'node:test'
import assert from 'node:assert/strict'
import {unlock} from '../src/rewards.js'
import {incidentAt} from '../src/incidents.js'
test('only newly earned awards are announced',()=>{
 const data={},read=k=>data[k],save=(k,v)=>data[k]=v
 assert.equal(unlock(read,save,1,74,168).length,1)
 assert.equal(unlock(read,save,2,78,195).length,3)
 assert.equal(unlock(read,save,2,78,195).length,0)
})
test('each incident depends on the matching decision',()=>{
 ;['partner','favor','reviews','crew'].forEach((need,i)=>{
   assert.equal(incidentAt(i,{}).points,-4)
   assert.equal(incidentAt(i,{[need]:true}).points,8)
 })
})
