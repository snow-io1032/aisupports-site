import test from 'node:test';
import assert from 'node:assert/strict';
import { magazineIssues } from '../app/data/magazineIssues.ts';
import { jstDate, buildPost, liveMatches, matchesPost, normalized } from './threads-magazine.mjs';

const issue=magazineIssues.find(i=>i.date==='2026-12-30');
test('JST day boundary',()=>{
  assert.equal(jstDate(new Date('2026-12-29T14:59:59Z')),'2026-12-29');
  assert.equal(jstDate(new Date('2026-12-29T15:00:00Z')),'2026-12-30');
});
test('all world issues produce a plain, length-limited post linking the correct issue',()=>{
  for(const i of magazineIssues.filter(i=>i.world)){
    const t=buildPost(i);
    assert.ok(t.length<=500);
    assert.ok(t.includes(i.title));
    assert.ok(t.includes('/magazine/'+i.date+'?utm_source=threads&utm_medium=social'));
    assert.ok(!/(紹介|解説|説明)します。/.test(t));
  }
});
test('post match accepts both canonical and tracking links, rejects different issues',()=>{
  assert.ok(matchesPost({text:'https://aisupports.cc/magazine/'+issue.date+'?x=1'},issue));
  assert.ok(matchesPost({text:issue.title},issue));
  assert.ok(!matchesPost({text:'https://aisupports.cc/magazine/2026-12-29'},issue));
});
test('live publication requires the exact title, full body, sources, index and sitemap',()=>{
  const url='https://aisupports.cc/magazine/'+issue.date;
  const article='<link rel="canonical" href="'+url+'"><article><h1>'+issue.title+'</h1><p>'+issue.world.lead+'</p>'+
    issue.world.sections.map(s=>'<h2>'+s.heading+'</h2>'+s.paragraphs.map(p=>'<p>'+p+'</p>').join('')).join('')+
    issue.world.sources.map(s=>'<a href="'+s.url+'">source</a>').join('')+'</article>';
  const index='<a href="/magazine/'+issue.date+'">today</a>';
  const sitemap='<loc>'+url+'</loc>';
  assert.ok(liveMatches(issue,article,index,sitemap));
  assert.ok(!liveMatches(issue,article.replace(issue.world.lead,''),index,sitemap));
  assert.ok(!liveMatches(issue,article.replace(issue.world.sources[0].url,''),index,sitemap));
  assert.ok(!liveMatches(issue,article,'',sitemap));
  assert.ok(!liveMatches(issue,article,index,''));
  assert.equal(normalized('A&amp;B<!-- --> &#x65E5;'),'A&B日');
});
