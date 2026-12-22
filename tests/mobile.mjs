import {chromium} from 'playwright-core'
import {preview} from 'vite'
import {leagueServer} from '../server/app.js'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1',port:0}})
const league=leagueServer(':memory:')
await new Promise(resolve=>league.listen(0,'127.0.0.1',resolve))
let browser
try{
 browser=await chromium.launch({channel:'chrome',args:['--disable-gpu']})
 for(const [width,height] of [[320,640],[390,844],[740,360]]){
  const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(String(e)))
  page.setDefaultTimeout(5500)
  const tap=sel=>page.locator(sel).tap()
  const act=id=>tap('[data-do="'+id+'"]')
  const shot=async name=>{
    await page.screenshot({path:'.cache/'+name+width+'.png'})
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && window.scrollY===0))
  }
  const origin=width===390?'http://127.0.0.1:'+league.address().port+'/':server.resolvedUrls.local[0]
  await page.goto(origin+'?daily')
  await shot('today')
  await act('skip')
  await act('next')
  const room=await page.locator('#room').boundingBox()
  await page.touchscreen.tap(room.x+room.width*.35,room.y+room.height*.7)
  await tap('#map button:nth-of-type(2)')
  await act('scout')
  assert.match(await page.innerText('#talk'),/five percentage points/)
  await act('back')
  await act('next')
  await shot('desk')
  await act('build1')
  await shot('ask')
  await act('answer1')
  await act('next')
  await act('help')
  await act('build3')
  await act('answer2')
  await act('next')
  await act('safe')
  await act('next')
  await act('next')
  await tap('#lesson button:first-of-type')
  await shot('submit')
  const scenario=await page.inputValue('#scenario')
  for(const c of ['CFDRAUTWHB','CSDRUTWH-B','CDRWAUTHB'][scenario])
    await tap('[data-code="'+(c==='-'?'Wait':c)+'"]')
  assert.match(await page.innerText('.dailyResult'),/^Daily.*\/100/)
  await tap('#dayScore details:first-of-type summary')
  assert.match(await page.locator('#dayScore a').getAttribute('href'),/^data:image\/png/)
  if(width===390){
    await tap('.league summary')
    await tap('.league button')
    await page.getByText('Score posted.').waitFor()
    assert.match(await page.innerText('.league'),/You/)
    await shot('ranked')
  }
  await tap('#retry')
  for(const c of 'CFSRWHA')await tap('[data-code="'+c+'"]')
  assert.match(await page.innerText('.dailyResult'),/^Practice.*First result/)
  assert.deepEqual(errors,[])
  console.log(width,'passed')
  await page.close()
 }
}finally{await browser?.close();server.httpServer.close();league.close()}
