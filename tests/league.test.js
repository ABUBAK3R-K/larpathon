import {leagueServer} from '../server/app.js'
import {validate,monday} from '../server/league.js'
import {dailySetup} from '../src/daily.js'
import test from 'node:test'
import assert from 'node:assert/strict'
const p=dailySetup(51)
const moves=[...['CFDRAUTWHB','CSDRUTWH-B','CDRWAUTHB'][Math.floor(p.run/204)]].map(x=>x==='-'?'Wait':x)
const log={date:p.date,built:[2,3],answers:p.keys,choice:-1,prototype:-1,partner:'none',moves}
test('reject invalid runs and recompute scores',()=>{
 assert.equal(validate({...log,score:999}),100)
 for(const patch of [{date:'yesterday'},{moves:['B']},{choice:2},{built:[3,3]},{moves:[...moves,'W']},{answers:[4,5]}])
   assert.equal(validate({...log,...patch}),null)
 assert.equal(monday('2026-12-27'),'2026-12-21')
})
test('daily board keeps one result per cookie',async t=>{
 const server=leagueServer(':memory:')
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 t.after(()=>server.close())
 const url='http://127.0.0.1:'+server.address().port+'/api/board'
 const cookie=(await fetch(url)).headers.get('set-cookie').split(';')[0]
 const post=async()=>await (await fetch(url,{method:'POST',headers:{cookie,'content-type':'application/json'},body:JSON.stringify(log)})).json()
 assert.equal((await post()).accepted,true)
 const b=await post()
 assert.equal(b.accepted,false)
 assert.equal(b.daily[0].points,100)
 assert.equal(b.weekly[0].days,1)
})
