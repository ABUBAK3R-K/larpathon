export function board(root,log){
 if(!document.querySelector('meta[name="league"]'))return
 const el=document.createElement('details')
 el.className='league'
 el.innerHTML='<summary>Online standings</summary><p role="status">Loading…</p><div></div>'
 root.append(el)
 const msg=el.querySelector('p'),body=el.querySelector('div')
 let loaded=false
 async function load(post=false){
   try{
     const resp=await fetch('/api/board',post?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(log)}:{})
     if(!resp.ok)throw Error()
     const data=await resp.json()
     msg.textContent=post?(data.accepted?'Score posted.':'Your first posted score already counts.'):data.date+' · Top 20'
     body.replaceChildren()
     if(log&&!post&&data.date===log.date){
       const send=document.createElement('button')
       send.textContent='Post my anonymous daily result'
       send.onclick=()=>{send.disabled=true;load(true)}
       body.append(send)
     }
     for(const key of ['daily','weekly']){
       const title=document.createElement('h3')
       title.textContent=key==='daily'?'Today':'Weekly cup · Monday to Sunday'
       body.append(title)
       const list=document.createElement('ol')
       for(const row of data[key]){
         const li=document.createElement('li')
         li.textContent=(row.you?'You':row.name)+' · '+row.points+' pts'+(key==='weekly'?' in '+row.days+(row.days===1?' day':' days'):'')
         list.append(li)
       }
       if(!data[key].length)list.textContent='No scores yet.'
       body.append(list)
     }
   }catch{loaded=false;msg.textContent='Standings unavailable. Close and reopen to retry.'}
 }
 el.ontoggle=()=>{if(el.open&&!loaded){loaded=true;load()}}
}
