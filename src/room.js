const ink='#241d40',white='#fff4d5'
export const shirts=['#fb765d','#51d9b0','#ffba47','#9984ff','#5bb5fa','#fd8abe','#aefaff','#45387e']
const skins=['#ffcca0','#d58b5c','#9c5742','#ffdfb9']
const hairs=['#39283f','#773e51','#302444','#d56a41','#513c80']
let g
function r(x,y,w,h,color){
  g.fillStyle=color
  g.fillRect(Math.round(x),Math.round(y),w,h)
}
function box(x,y,w,h,c,b=ink){
  r(x,y,w,h,b)
  r(x+1,y+1,w-2,h-2,c)
}
function word(s,x,y,size,c=white){
  g.fillStyle=c
  g.font='900 '+size+'px monospace'
  g.textAlign='center'
  g.fillText(s,x,y)
}
function dot(x,y,c){
  r(x-2,y,5,1,c);r(x,y-2,1,5,c)
}
function face(x,y,a,t){
  const {hair:h,skin,shirt,gear}=a
  const c=shirts[shirt],f=skins[skin],p=hairs[h]
  g.save();g.translate(x,y)
  // shoulders, hood and drawstrings
  box(-10,0,20,13,c);box(-8,-2,16,6,c)
  r(-5,3,10,6,c);r(-3,3,1,5,white);r(2,3,1,4,white)
  r(-9,7,18,4,'#27193244')
  g.translate(0,t%12===1?1:0)
  if(h===1||h===4)for(const i of [-1,1])box(i*9-3,-13,7,15,p)
  if(h===2)for(let i=-1;i<2;i++)box(i*6-5,-21+Math.abs(i)*2,10,10,p)
  if(h===1)for(const i of [-1,1])box(i*8-4,-20,8,8,p)
  box(-10,-15,20,14,p);box(-8,-18,16,17,p)
  r(-9,-14,18,10,p);r(-7,-16,14,6,p)
  box(-11,-8,22,6,f);box(-8,-12,16,14,f)
  r(-9,-7,18,4,f);r(-7,-3,14,3,f);r(-6,0,12,1,'#cd785d')
  r(-8,-14,16,4,p)
  for(let i=-8;i<8;i+=3)r(i,-11,3,h===2?2:1+Math.abs((i+h*3)%5),p)
  r(-6,-16,6,1,'#ffffff35');r(-7,-15,3,1,'#ffffff35')
  for(const i of [-1,1]){
    r(i*4-1,-7,2,t%23===2?1:3,ink)
    r(i*6-1,-4,2,1,'#ef806f')
    if(gear===1){box(i*4-3,-9,7,6,'#68598a');r(i*4-2,-8,2,1,white);r(-1,-7,2,1,ink)}
    if(gear===2){box(i*10-2,-10,5,8,c);r(i*10-1,-8,2,4,ink)}
  }
  if(gear===2){r(-10,-16,2,7,c);r(8,-16,2,7,c);box(-9,-19,18,4,c)}
  if(gear===3){box(-9,-19,18,7,c);box(-11,-14,22,4,c);r(-5,-18,3,2,white)}
  r(-1,-2,2,1,ink)
  g.restore()
}
export function portrait(el,a){
  g=el.getContext('2d')
  g.clearRect(0,0,32,34)
  face(16,22,a,0)
}
function plant(x,y){
  r(x-10,y-1,21,3,'#35254855')
  for(let i=-2;i<=2;i++){
    const j=y-22+Math.abs(i)*4
    box(x+i*4-3,j,7,11,'#268479')
    r(x+i*4-2,j+1,3,6,'#73ce79')
    r(x+i*3,j+6,2,y-j-9,'#215267')
  }
  box(x-6,y-9,13,10,'#ce6951');box(x-7,y-10,15,4,'#ffb465')
  r(x-4,y-6,3,5,'#f38e58')
}
function scene(late){
  r(0,0,400,255,'#443761')
  for(let x=0;x<400;x+=10)r(x,0,2,106,'#382f56')
  for(const x of [10,62,300,352]){
    box(x,10,38,66,'#9881aa')
    r(x+3,13,32,59,late?'#f99986':'#81d5f4')
    r(x+3,32,32,39,late?'#ffbf8e':'#b6eff3')
    r(x+8,25,10,3,white);r(x+5,28,21,3,white)
    for(let i=0;i<4;i++){
      const y=40+(x+i*13)%17
      r(x+3+i*8,y,8,72-y,'#778eca')
      for(let k=y+3;k<69;k+=5)r(x+5+i*8,k,3,2,'#aedefd')
    }
    r(x+17,11,3,62,ink);r(x,34,36,3,ink)
    box(x-2,71,42,6,'#b099ae')
  }
  r(0,0,400,6,ink)
  for(let x=6;x<400;x+=44){r(x,4,34,4,'#73537b');r(x+2,5,30,2,'#ffe4a4')}
  // stage curtains and projection screen
  box(103,0,194,98,'#743d72')
  for(let x=105;x<295;x+=10){r(x,0,6,96,'#a14768');r(x+2,0,2,96,'#d85c68')}
  box(122,7,156,68,'#e6cbaa')
  box(125,10,150,62,'#272444')
  for(let x=130;x<275;x+=5)for(let y=14;y<70;y+=5)r(x,y,1,1,'#393159')
  word('B I T C A M P',200,30,13,'#ffcb63')
  word('SUBMIT BY 6 PM',200,65,8,'#bfb4ec')
  for(let i of [-1,1]){
    dot(200+i*55,44,'#72ebc1');dot(200+i*62,35,'#ff926c')
    const x=i<0?0:284
    for(let j=0;j<116;j++)r(x+j,8+Math.sin(j/116*Math.PI)*12,1,1,ink)
    for(let j=3;j<116;j+=12){
      for(let k=0;k<6;k++)r(x+j-3+Math.floor(k/2),9+Math.sin(j/116*Math.PI)*12+k,8-k,1,shirts[(j-3)/12%6])
    }
  }
  // parquet and perimeter
  for(let y=90;y<260;y+=10){
    r(0,y,400,10,'#b86861')
    for(let x=-(y%30);x<400;x+=40){
      r(x,y,39,9,['#e99973','#eb9f74','#e39470'][Math.abs(x+y)%3])
      r(x,y,39,1,'#ffb786');r(x+7,y+4,10,1,'#ce8067');r(x+23,y+6,7,1,'#ffb583')
    }
  }
  box(80,90,240,17,'#73445c')
  box(80,82,240,16,'#c47b65')
  for(let x=81;x<319;x+=14)r(x,83,1,14,'#93505b')
  r(81,96,238,2,'#ffcc86')
  for(let i=0;i<3;i++)box(165-i*5,98+i*5,70+i*10,6,'#ffc583')
  for(const x of [96,282]){
    box(x,62,22,31,'#51486a')
    for(const y of [65,77]){box(x+5,y,12,12,'#292542');r(x+9,y+4,4,4,'#72638c')}
  }
  for(const x of [21,54,346,379])plant(x,96)
  for(const x of [12,387])plant(x,188)
  box(127,138,146,111,'#665794','#854e60')
  box(130,141,140,105,'#554b84','#d39792')
  for(let x=134;x<270;x+=7){r(x,144,3,2,'#9183b7');r(x,241,3,2,'#9183b7')}
}

function desk(x,y,n,a,t,empty){
  const player=n===0
  const w=player?104:90
  g.save();g.translate(x,y)
  r(-w/2-3,24,w+6,8,'#44244252')
  for(const s of [-1,1])box(s*(w/2-7)-3,17,6,14,'#504666')
  box(-w/2,8,w,15,'#794252')
  box(-w/2,2,w,16,player?'#ffcf76':'#f6b581')
  r(-w/2+1,3,w-2,2,white)
  r(-w/2+1,17,w-2,2,'#cd7860')
  for(const s of (player?[0]:[-1,1])){
    const i=n*2+s
    g.save();g.translate(s*20,1)
    if(player)g.scale(1.65,1.65)
    const b=player?a:{skin:i%4,hair:(n+(s===1?2:0))%5,shirt:(n*3+i)%6,gear:(i+n)%4}
    if(!player||!empty){
      box(-12,-8,24,14,'#615880')
      face(0,player?-7:-5,b,t+i)
      if(player)for(const side of [-1,1])box(side*11-2,-3,5,9,shirts[b.shirt])
      for(const j of [-1,1])box(j*10-3,3+(t+i+j)%2,6,5,skins[b.skin])
    }
    box(-10,0,20,12,player?'#433879':'#625d86')
    r(-9,1,18,1,'#afaacb')
    if(player&&a.sticker===1){
      r(-3,4,3,2,'#ff81aa');r(1,4,3,2,'#ff81aa')
      for(let j=0;j<3;j++)r(j-2,6+j,5-2*j,'#ff81aa')
    }else if(player&&a.sticker===2){
      r(0,3,2,3,'#ffdf55');r(-2,6,5,1,'#ffdf55');r(-1,7,2,3,'#ffdf55')
    }else dot(0,6,player?'#ffdb61':shirts[b.shirt])
    box(-12,11,24,3,'#aba4bd')
    g.restore()
  }
  const mug=player?30:0
  box(mug-4,6,8,9,'#ff7953');r(mug-4,6,8,2,white)
  if((t+n)%4<3)r(mug,1-(t+n)%4,1,3,white)
  if(player){box(-40,5,13,9,white);r(-38,7,8,1,ink);r(-38,10,6,1,ink)}
  g.restore()
}
import {desks as spots} from './floor.js'
export {spots}
let backdrop,night
function walker(x,y,a,step){
  r(x-11,y-1,23,3,'#30243f66')
  for(const s of [-1,1]){
    const lift=step&&s===1?2:0
    box(x+s*4-3,y-8-lift,7,9,'#454465')
    r(x+s*4-3,y-2-lift,7,2,white)
  }
  face(x,y-18,a,step)
}
export function draw(canvas,a,time,focus,t,mentor,walk,sponsor){
  const late=time.includes('PM')&&!time.startsWith('12')
  if(!backdrop||night!==late){
    night=late;backdrop=document.createElement('canvas')
    backdrop.width=400;backdrop.height=255
    g=backdrop.getContext('2d');scene(late)
  }
  g=canvas.getContext('2d')
  g.drawImage(backdrop,0,0)
  word(time,200,53,21,'#fff6d8')
  const behind=walk&&walk.y<130
  if(behind)walker(walk.x,walk.y,a,walk.step)
  for(const i of [1,5,6,2,3,4,0])desk(...spots[i],i,a,t,walk)
  if(sponsor){
    const cx=Math.round(355-290*sponsor.progress)
    for(let i=0;i<3;i++){
      walker(cx+i*29,185,{hair:i+1,skin:i,shirt:2,gear:i+1},sponsor.progress===1?0:Math.floor(cx/6)%2)
      box(cx+i*29-4,169,9,7,white)
    }
    box(cx-9,132,78,13,'#ffdc68')
    word(sponsor.name,cx+30,142,10,ink)
  }
  if(walk&&!behind)walker(walk.x,walk.y,a,walk.step)
  if(mentor){
    const {progress,who,name,side}=mentor
    const x=Math.round(side===1?-15+153*progress:415-153*progress)
    const y=Math.round(181+31*Math.max(0,progress*4-3))
    walker(x,y,who,progress===1?0:Math.floor(progress*20)%2)
    box(x-16,y-52,32,12,'#92efd3')
    word(name,x,y-43,9,ink)
  }
  for(let i=1;i<=6;i++){
    if((i+Math.floor(t/9))%4===0){
      const [x,y]=spots[i]
      box(x-9,y-25,18,11,white)
      for(let j=0;j<3;j++)r(x-5+j*4,y-20-(t%3===j?2:0),2,2,ink)
    }
  }
  const [x,y]=focus===-1?[200,8]:walk?[walk.x,walk.y]:spots[focus]||spots[0]
  const py=focus===-1?75:y-(walk?55:focus===0?58:42)+Math.round(Math.sin(t)*2)
  box(x-15,py,30,12,'#ffdd60')
  word(focus===-1?'TIME':focus&&!walk?'TEAM':'YOU',x,py+9,9,ink)
  for(let i=0;i<4;i++)r(x-4+i,py+11+i,8-i*2,1,ink)
}
