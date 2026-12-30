import { readFile, writeFile, appendFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { magazineIssues } from '../app/data/magazineIssues.ts';

export const SITE = 'https://aisupports.cc';
export const ACCOUNT = 'yukidaruman.ai';
const GRAPH = 'https://graph.threads.net/v1.0';
const REPO = 'snow-io1032/aisupports-site';
const limit = 500;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

export function jstDate(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

export function buildPost(issue) {
  const region = issue.world.region === issue.world.country ? issue.world.country : issue.world.region + '・' + issue.world.country;
  const url = SITE + '/magazine/' + issue.date + '?utm_source=threads&utm_medium=social&utm_campaign=world_ai_cases';
  // Future issues are written in plain form. For older polite descriptions, only
  // convert unambiguous editorial verbs; omit other polite sentences rather than guess.
  const description = issue.description.replace(/(紹介|解説|説明|整理|検証|考察|比較|確認)します([。！？])/g, '$1する$2');
  const plain = (description.match(/[^。！？]+[。！？]?/g) || []).filter(s => !/(です|でした|ます|ました|ません|ましょう|ください)([。！？]|$)/.test(s)).join('').trim();
  const header = '【世界の中小企業AI導入事例｜' + region + '】\n' + issue.title;
  const footer = '本文・出典・自社で試す方法\n' + url + '\n#AI導入 #中小企業';
  const text = [header, plain, footer].filter(Boolean).join('\n\n');
  const shorter = [header, footer].join('\n\n');
  if (shorter.length > limit) throw new Error('Article title is too long for Threads.');
  return text.length <= limit ? text : shorter;
}

export function normalized(s) {
  return s.replace(/<!--[^]*?-->/g, '').replace(/<[^>]*>/g, '').replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[\da-f]+);/gi, entity => {
    const k = entity.slice(1,-1).toLowerCase();
    if (k.startsWith('#')) {
      const n = k.startsWith('#x') ? parseInt(k.slice(2),16) : Number(k.slice(1));
      return n >= 0 && n <= 0x10ffff ? String.fromCodePoint(n) : entity;
    }
    return ({amp:'&', quot:'"', apos:"'", lt:'<', gt:'>'})[k] || entity;
  }).replace(/\s+/g,'').normalize('NFC');
}

export function liveMatches(issue, article, index, sitemap) {
  const path = '/magazine/' + issue.date;
  const canonical = SITE + path;
  const body = article.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1] || '';
  const heading = body.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '';
  const plainBody = normalized(body);
  return article.includes('rel="canonical" href="' + canonical + '"') &&
    normalized(heading) === normalized(issue.title) &&
    plainBody.includes(normalized(issue.world.lead)) &&
    issue.world.sections.every(s => plainBody.includes(normalized(s.heading)) && s.paragraphs.every(p => plainBody.includes(normalized(p)))) &&
    issue.world.sources.length > 0 && issue.world.sources.every(s => body.includes(s.url.replaceAll('&','&amp;')) || body.includes(s.url)) &&
    index.includes('href="' + path + '"') && sitemap.includes('<loc>' + canonical + '</loc>');
}

async function siteText(path) {
  const response = await fetch(SITE + path, { redirect:'error', cache:'no-store', signal:AbortSignal.timeout(15000), headers:{'Cache-Control':'no-cache'} });
  if (!response.ok) throw new Error('Production page unavailable: ' + path + ' (HTTP ' + response.status + ')');
  return response.text();
}
async function confirmLive(issue, tries = 8) {
  for (let i=0; i<tries; i++) {
    try {
      const pages = await Promise.all(['/magazine/'+issue.date,'/magazine','/sitemap.xml'].map(siteText));
      if (liveMatches(issue, ...pages)) return;
    } catch { /* network or deployment still pending */ }
    if (i+1<tries) await wait(30000);
  }
  throw new Error('Production publication cannot be verified; nothing posted.');
}

async function graph(path, params={}, method='GET') {
  const token = process.env.THREADS_ACCESS_TOKEN;
  if (!token) throw new Error('THREADS_ACCESS_TOKEN is missing.');
  const url = new URL(GRAPH + '/' + path);
  const headers = {Authorization:'Bearer ' + token};
  const config = {method, headers, redirect:'error', signal:AbortSignal.timeout(20000)};
  if (method==='GET') Object.entries(params).forEach(([k,v]) => url.searchParams.set(k,v));
  else config.body = new URLSearchParams(params);
  let response;
  try { response = await fetch(url, config); } catch { throw new Error('Threads API request failed: ' + method + ' ' + path); }
  let data;
  try { data = await response.json(); } catch { throw new Error('Threads API returned unreadable response.'); }
  if (!response.ok || data.error) {
    const code = Number(data.error?.code) || 0;
    throw new Error('Threads API failure: ' + method + ' ' + path + ' HTTP ' + response.status + ' code ' + code);
  }
  return data;
}

async function accountGuard() {
  const profile = await graph('me',{fields:'id,username'});
  if (profile.username !== ACCOUNT || !/^\d+$/.test(String(profile.id))) throw new Error('Threads account mismatch; posting blocked.');
  return String(profile.id);
}

export function matchesPost(post, issue) {
  const text = post.text || '';
  return text.includes(SITE+'/magazine/'+issue.date) || text.includes(issue.title);
}
async function existingPost(issue) {
  let after;
  const visited = new Set();
  for (let i=0; i<20; i++) {
    const params={fields:'id,text,permalink,timestamp',limit:'50'};
    if (after) params.after=after;
    const result = await graph('me/threads',params);
    if (!Array.isArray(result.data)) throw new Error('Cannot verify existing Threads posts.');
    const found = result.data.find(p=>matchesPost(p,issue));
    if (found) return found;
    if (!result.paging?.next) return null;
    after = result.paging?.cursors?.after;
    if (!after || visited.has(after)) throw new Error('Cannot safely paginate Threads posts.');
    visited.add(after);
  }
  throw new Error('Threads duplicate check exceeded 1000 posts; manual review needed.');
}

async function priorAttempt(date) {
  if (!process.env.GH_TOKEN) throw new Error('GitHub token missing for publication ledger.');
  const url = 'https://api.github.com/repos/'+REPO+'/actions/artifacts?name=threads-attempt-'+date+'&per_page=100';
  const response = await fetch(url,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},redirect:'error',signal:AbortSignal.timeout(15000)});
  if (!response.ok) throw new Error('Cannot check publication ledger (HTTP '+response.status+').');
  const data = await response.json();
  if (!Array.isArray(data.artifacts)) throw new Error('Invalid publication ledger response.');
  return data.artifacts.some(a=>a.name==='threads-attempt-'+date && !a.expired);
}

async function output(name,value) {
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT,name+'='+value+'\n');
}
async function report(message) {
  console.log(message);
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY,message+'\n\n');
}

async function prepare(publish) {
  const date=jstDate();
  const matches=magazineIssues.filter(i=>i.date===date && i.world);
  if (!matches.length) { await report('No current JST issue in this checkout; no post.'); return; }
  if (matches.length!==1) throw new Error('Duplicate magazine entries; posting blocked.');
  const issue=matches[0];
  await confirmLive(issue);
  const id=await accountGuard();
  const already=await existingPost(issue);
  if (already) { await report('Already posted: '+(already.permalink || already.id)); return; }
  const text=buildPost(issue);
  await report('Verified production and Threads account @'+ACCOUNT+'.\n\n'+text);
  if (!publish) { await report('DRY RUN: no publication request sent.'); return; }
  if (await priorAttempt(date)) throw new Error('A previous publish attempt exists but no confirmed post is visible. Review Threads before any retry.');
  await writeFile('threads-attempt.json',JSON.stringify({date, account:ACCOUNT, article:SITE+'/magazine/'+date, run:process.env.GITHUB_RUN_ID})+'\n');
  // No credential is saved in the artifact.
  await output('date',date);
  await output('ready','true');
  await report('Ready to publish after durable attempt marker is uploaded.');
}

async function publishPrepared() {
  const marker=JSON.parse(await readFile('threads-attempt.json','utf8'));
  if (marker.date!==jstDate() || marker.account!==ACCOUNT || marker.run!==process.env.GITHUB_RUN_ID) throw new Error('Publication attempt marker mismatch.');
  const issue=magazineIssues.find(i=>i.date===marker.date && i.world);
  if (!issue) throw new Error('Publication issue missing.');
  // Only publish after checking production, account, and history again.
  await confirmLive(issue,1);
  const id=await accountGuard();
  const previous=await existingPost(issue);
  if (previous) { await report('Already posted: '+(previous.permalink || previous.id)); return; }
  if (!await priorAttempt(marker.date)) throw new Error('Durable attempt marker not visible; posting blocked.');
  const result=await graph(id+'/threads',{media_type:'TEXT',text:buildPost(issue),auto_publish_text:'true'},'POST');
  if (!result.id || !/^\d+$/.test(String(result.id))) throw new Error('Publication response did not contain a media ID. Check account manually.');
  // An ambiguous POST is never repeated automatically; the marker remains.
  for (let i=0;i<6;i++) {
    const found=await existingPost(issue);
    if (found) { await report('Published: '+(found.permalink || found.id)); return; }
    await wait(5000);
  }
  throw new Error('Publication API accepted the post, but it is not yet visible; check manually. Do not retry blindly.');
}

async function main() {
  const mode=process.argv[2];
  if (mode==='preview') {
    const issue=magazineIssues.find(i=>i.date===(process.argv[3] || jstDate()) && i.world);
    if (!issue) throw new Error('Requested issue not found.');
    await confirmLive(issue,1);
    await report(buildPost(issue));
  } else if (mode==='prepare') await prepare(process.env.PUBLISH==='true');
  else if (mode==='publish') await publishPrepared();
  else throw new Error('Unknown mode.');
}
if (import.meta.url===pathToFileURL(process.argv[1] || '').href) main().catch(e=>{console.error(e.message);process.exitCode=1;});
