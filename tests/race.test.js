import {parseRace,encodeRace} from '../src/race.js'
import assert from 'node:assert/strict'
import test from 'node:test'
test('challenge links replay only valid wins',()=>{
 const v='1~CSDRUTWH-B'
 assert.equal(encodeRace(parseRace(v)),v)
 for(const x of [null,'3~CFDRAUTWHB','0~B','0~CRDW-UTH-B',v+'B','1~CCDRUTWHB'])assert.equal(parseRace(x),null)
})
