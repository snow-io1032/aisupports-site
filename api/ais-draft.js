export default async function handler(req,res){
res.setHeader('Cache-Control','no-store')
if(req.method!=='POST'||!['https://aisupports.cc','https://www.aisupports.cc'].includes(req.headers.origin)||req.headers['content-type']!=='application/json')return res.status(403).end()
const fail=status=>res.status(status).end()
try{
const url=new URL(req.body.url)
if(!/^https?:$/.test(url.protocol)||url.username||url.password||url.port||url.href.length>1500||!/^([a-z0-9-]+\.)+[a-z]{2,63}$/i.test(url.hostname)||/\.(local|internal|localhost)$/i.test(url.hostname))return fail(400)
url.hash=''
const r=await fetch('https://jisseki.io/api/trpc/matching.problems.draftFromUrl',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({json:{url:url.href}}),signal:AbortSignal.timeout(55000)})
const d=(await r.json()).result?.data?.json
if(!d?.targetWorkflow&&!d?.rawProblem)return fail(502)
return res.status(200).json(d)
}catch{return fail(502)}}
