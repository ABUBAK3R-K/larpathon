import {dailySetup,grade} from '../src/daily.js'
import {briefs} from '../src/briefs.js'
import {newGame,step,score} from '../src/game.js'
export function replay(moves,network){
 if(!Array.isArray(moves)||moves.length>13)return null
 let state=newGame(network)
 for(const move of moves){
   const next=step(state,move)
   if(next===state)return null
   state=next
 }
 return state.status==='playing'?null:state
}
export function validate(log,now=Date.now()){
 const puzzle=dailySetup(briefs.length,now)
 if(!log||log.date!==puzzle.date)return null
 const {built,answers,choice,prototype,partner}=log
 const index=i=>Number.isInteger(i)&&i>=0&&i<=3
 const pair=a=>Array.isArray(a)&&a.length===2&&a.every(index)
 if(!pair(built)||built[0]===built[1]||!pair(answers))return null
 if(!(prototype===-1||index(prototype)&&prototype!==built[0]))return null
 if(!['test','pitch','none'].includes(partner))return null
 if(choice!==-1&&(!index(choice)||built.includes(choice)))return null
 const network=Math.floor(puzzle.run/(4*briefs.length))
 const state=replay(log.moves,network)
 if(!state)return null
 const odds=[20,30,40,50][choice]/(prototype===choice?2:1)-(partner==='pitch'?5:0)
 const pitch=choice===-1?6:puzzle.checks[choice]<odds?-18:[13,18,24,32][choice]
 const reviews=answers.filter((a,i)=>a===puzzle.keys[i]).length
 return grade(score(state),network,reviews,built.reduce((sum,i)=>sum+[8,9,12,14][i],0),pitch)
}
export function monday(date){
 const d=new Date(date+'T00:00:00Z')
 d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7)
 return d.toISOString().slice(0,10)
}
