import {streak} from '../src/postcard.js'
import test from 'node:test'
import assert from 'node:assert/strict'
test('only consecutive first-attempt wins count, including across years',()=>{
 const read=k=>({'daily.2027-01-01':'45/100','daily.2026-12-31':'70/100','daily.2026-12-30':'Miss'})[k]
 assert.equal(streak('2027-01-01',read),2)
 assert.equal(streak('2026-12-30',read),0)
})
