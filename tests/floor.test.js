import {test} from 'node:test'
import assert from 'node:assert/strict'
import {path,clear,nearest,slide} from '../src/floor.js'
test('open floor accepts arbitrary destinations and diagonals',()=>{
 for(const p of [[225,170],[140,199],[58,180],[302,178]])
   assert.deepEqual(path([200,179],p),[p])
 assert.deepEqual(slide(155,182,1,2),[156,184])
 assert.deepEqual(slide(181,201,0,2),[181,201])
})
test('walks around desks to the stage, edges and back row',()=>{
 let from=[200,180]
 for(const target of [[33,112],[177,246],[343,119],[356,251],[120,210],[200,177]]){
   const route=path(from,target)
   assert.deepEqual(route.at(-1),target)
   for(const waypoint of route){
     assert(clear(from,waypoint))
     from=waypoint
   }
 }
 for(let x=0;x<400;x+=7)for(let y=0;y<=255;y+=7)assert(nearest(x,y))
})
