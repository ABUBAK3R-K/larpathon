import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {preview} from 'vite'
const server=await preview({preview:{host:'127.0.0.1',port:0}})
let browser
try{
 browser=await chromium.launch({channel:'chrome',args:['--disable-gpu']})
 for(const width of [1366,360]){
  const mobile=width===360
  const page=await browser.newPage({viewport:{width,height:mobile?800:768},hasTouch:mobile})
  const errors=[]
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('pageerror',m=>errors.push(String(m)))
  if(mobile)await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}}))
  await page.goto(server.resolvedUrls.local[0]+'?quick')
  page.setDefaultTimeout(30000)
  const button=c=>page.locator('[data-code="'+(c==='-'?'Wait':c)+'"]')
  const route=async s=>{for(const c of s)await button(c)[mobile?'tap':'click']()}
  const shot=async name=>{
    await page.waitForTimeout(250)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await page.screenshot({path:'.cache/'+name+width+'.png'})
  }
  await shot('open')
  await button('C').press('Enter')
  await route('DR')
  await shot('mid')
  await route('-UTW-B')
  assert.match(await page.innerText('#detail'),/110 pts/)
  await page.click('#retry')
  await route('CFSRWHA')
  assert.match(await page.innerText('#detail'),/Unfinished.*Submit/)
  await page.click('#retry')
  await route('CRDW-UTH-B')
  assert.match(await page.innerText('#result'),/Missed by 2/)
  await page.click('#restart')
  await page.reload()
  if(!mobile)assert.match(await page.innerText('#best'),/110/)
  for(const [i,r,score] of [[0,'CFDRAUTWHB',130],[1,'CSDRUTWH-B',126],[2,'CDRWAUTHB',123]]){
    await page.selectOption('select',String(i))
    await route(r)
    assert.match(await page.innerText('#detail'),new RegExp(score+' pts'))
  }
  await shot('result')
  await page.click('#next')
  await page.selectOption('select','daily')
  await button('C').dblclick()
  assert.equal(await page.locator('.block').count(),1)
  await page.goto(server.resolvedUrls.local[0]+'?quick&race=1~CSDRUTWH-B')
  assert.match(await page.innerText('#status'),/Beat 126/)
  assert.equal(await page.locator('.raceLine').count(),0)
  await route('CSDRUTWH-B')
  await page.getByText('Play both timelines').click()
  assert.equal(await page.locator('.raceLine').count(),4)
  await shot('race')
  assert.deepEqual(errors,[])
  console.log(width,'passed')
 }
}finally{await browser?.close();server.httpServer.close()}
