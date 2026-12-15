import { put, get } from '@vercel/blob'
import { randomUUID } from 'node:crypto'

const options={access:'private',contentType:'application/json',addRandomSuffix:false}
const keys=['targetWorkflow','rawProblem','currentProcess','desiredOutcome']
const labels=['提案テーマ','想定される課題','現在の業務フロー（推定）','改善の方向性']
async function requestEngineer(body,res){
 const {id,contact,values}=body
 if(!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id)||typeof contact!=='string'||contact.length>160||/[\r\n]/.test(contact)||!Array.isArray(values)||values.length!==4||values.some(v=>typeof v!=='string'||v.length>8000)||!values.some(v=>v.trim()))return res.status(400).end()
 const original=await get('drafts/'+id+'.json',{access:'private'})
 if(!original||original.statusCode!==200)return res.status(404).end()
 const draft=await new Response(original.stream).json()
 const request={id,url:draft.url,contact:contact.trim(),values,requestedAt:new Date().toISOString()}
 const path='requests/'+id+'.json'
 try{
   await put(path,JSON.stringify(request),options)
 }catch(err){
   const previous=await get(path,{access:'private'})
   if(!previous||previous.statusCode!==200)throw err
   const saved=await new Response(previous.stream).json()
   if(saved.contact!==request.contact||JSON.stringify(saved.values)!==JSON.stringify(values))return res.status(409).end()
   request.requestedAt=saved.requestedAt
 }
 try{
 const delivered=await get('sent/'+id+'.json',{access:'private'})
 if(delivered?.statusCode===200)return res.status(200).json({ok:true})
 const address='hello@aisupports.cc'
 const text=['AIエンジニアへの依頼','受付番号 '+id,request.requestedAt,'企業URL '+draft.url,'連絡先 '+(request.contact||'未入力'),...labels.map((name,i)=>name+'\n'+values[i])].join('\n\n')
 const mail=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY.trim(),'Content-Type':'application/json','Idempotency-Key':'engineer-'+id},body:JSON.stringify({from:'AISupports <'+address+'>',to:[address],subject:'【AISupports】AIエンジニアへの依頼 '+id.slice(0,8),text}),signal:AbortSignal.timeout(11000)})
 if(!mail.ok){
   const err=await mail.json().catch(()=>({}))
   const reason=/domain.*verif/i.test(err.message)?'domain':/testing emails/i.test(err.message)?'sandbox':/^[a-z_]{1,48}$/.test(err.name)?err.name:'rejected'
   console.error('Proposal notification rejected',mail.status,reason)
   return res.status(202).json({ok:true,pending:true})
 }
 const receipt=await mail.json()
 if(!receipt.id)return res.status(202).json({ok:true,pending:true})
 await put('sent/'+id+'.json',JSON.stringify({mailId:receipt.id,acceptedAt:new Date().toISOString()}),options).catch(()=>{})
 return res.status(200).json({ok:true})
 }catch{console.error('Proposal notification pending');return res.status(202).json({ok:true,pending:true})}
}
export default async function handler(req,res){
res.setHeader('Cache-Control','no-store')
if(req.method!=='POST'||!['https://aisupports.cc','https://www.aisupports.cc'].includes(req.headers.origin)||req.headers['content-type']!=='application/json')return res.status(403).end()
const fail=status=>res.status(status).end()
try{
if(process.env.VERCEL_ENV!=='production')return fail(403)
if(req.body?.action==='request')return await requestEngineer(req.body,res)
if(req.body?.saveDraft!==true)return fail(400)
const url=new URL(req.body.url)
if(!/^https?:$/.test(url.protocol)||url.username||url.password||url.port||url.href.length>1500||!/^([a-z0-9-]+\.)+[a-z]{2,63}$/i.test(url.hostname)||/\.(local|internal|localhost)$/i.test(url.hostname))return fail(400)
url.hash='';url.search=''
const r=await fetch('https://jisseki.io/api/trpc/matching.problems.draftFromUrl',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({json:{url:url.href}}),signal:AbortSignal.timeout(55000)})
const d=(await r.json()).result?.data?.json
if(!d?.targetWorkflow&&!d?.rawProblem)return fail(502)
const id=randomUUID()
const proposal=Object.fromEntries(keys.map(k=>[k,typeof d[k]==='string'?d[k]:'']))
await put('drafts/'+id+'.json',JSON.stringify({id,createdAt:new Date().toISOString(),url:url.href,...proposal}),options)
return res.status(200).json({...proposal,id})
}catch{return fail(502)}}
