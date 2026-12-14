export async function onRequestPost({request:req}){
const u=new URL(req.url)
const fail=status=>new Response(null,{status})
if(req.method!=='POST'||req.headers.get('Origin')!==u.origin||req.headers.get('Content-Type')!=='application/json')return fail(403)
try{
const url=new URL((await req.json()).url)
if(!/^https?:$/.test(url.protocol)||url.username||url.password||url.port||url.href.length>1500||!/^([a-z0-9-]+\.)+[a-z]{2,63}$/i.test(url.hostname)||/\.(local|internal|localhost)$/i.test(url.hostname))return fail(400)
url.hash=''
const r=await fetch('https://jisseki.io/api/trpc/matching.problems.draftFromUrl',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({json:{url:url.href}}),signal:AbortSignal.timeout(55000)})
const d=(await r.json()).result?.data?.json
if(!d?.targetWorkflow&&!d?.rawProblem)return fail(502)
return Response.json(d,{headers:{'Cache-Control':'no-store'}})
}catch{return fail(502)}}
