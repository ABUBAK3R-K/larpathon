import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {randomUUID} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {validate,monday} from './league.js'
import {dailySetup} from '../src/daily.js'
export function leagueServer(file='shippd.sqlite'){
 const db=new DatabaseSync(file)
 db.exec('CREATE TABLE IF NOT EXISTS scores(day TEXT, player TEXT, points INTEGER, PRIMARY KEY(day,player))')
 const add=db.prepare('INSERT OR IGNORE INTO scores VALUES(?,?,?)')
 const list=db.prepare('SELECT player, SUM(points) AS points, COUNT(*) AS days FROM scores WHERE day BETWEEN ? AND ? GROUP BY player ORDER BY points DESC, player LIMIT 20')
 const server=createServer(async(req,res)=>{
   function send(status,data){
     res.writeHead(status,{'content-type':'application/json','cache-control':'no-store'})
     res.end(JSON.stringify(data))
   }
   try{
     const path=new URL(req.url,'http://localhost').pathname
     if(path!=='/api/board'){
       if(req.method!=='GET'||!(path==='/'||path==='/index.html'||/^\/assets\/[\w.-]+\.(css|js)$/.test(path)))return send(404,{})
       const body=readFileSync('dist'+(path==='/'?'/index.html':path))
       res.writeHead(200,{'content-type':path.endsWith('js')?'text/javascript':path.endsWith('css')?'text/css':'text/html; charset=utf-8'})
       return res.end(path.startsWith('/assets/')?body:body.toString().replace('<head>','<head><meta name="league" content="enabled">'))
     }
     let id=req.headers.cookie?.match(/(?:^|; *)shippd=([a-f0-9-]{36})(?:;|$)/)?.[1]
     const now=Date.now(),date=dailySetup(51,now).date
     let accepted
     if(req.method==='POST'){
       if(!id||req.headers['content-type']!=='application/json'||req.headers['sec-fetch-site']==='cross-site')return send(403,{})
       let body=''
       for await(const chunk of req){body+=chunk;if(body.length>3000)return send(413,{})}
       const points=validate(JSON.parse(body),now)
       if(points===null)return send(422,{})
       accepted=!!add.run(date,id,points).changes
     }else if(req.method!=='GET')return send(405,{})
     if(!id){
       id=randomUUID()
       res.setHeader('Set-Cookie','shippd='+id+'; Path=/api; SameSite=Strict; HttpOnly; Max-Age=31536000')
     }
     const rows=from=>list.all(from,date).map(r=>({name:'Player '+r.player.slice(0,6),points:r.points,days:r.days,you:r.player===id}))
     send(200,{date,accepted,daily:rows(date),weekly:rows(monday(date))})
   }catch(e){send(e.code==='ENOENT'?404:400,{})}
 })
 server.on('close',()=>db.close())
 return server
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
 leagueServer(process.env.DB_PATH).listen(Number(process.env.PORT||4175),process.env.HOST||'127.0.0.1')
