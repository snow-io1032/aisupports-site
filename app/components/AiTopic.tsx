import Link from "next/link";
import {topics,type Topic} from "../data/aiTopics";
import type {Metadata} from "next";
export function topicMeta(slug:Topic):Metadata{
 const [title,description]=topics[slug],path="/"+slug;
 return {title:title+" | AISupports",description,alternates:{canonical:path},openGraph:{title,description,url:path,type:"website",locale:"ja_JP"},twitter:{card:"summary",title,description}};
}
export default function AiTopic({slug}:{slug:Topic}){
 const [title,lead,q1,a1,q2,a2,q3,a3,href,label]=topics[slug];
 const sections=[[q1,a1],[q2,a2],[q3,a3]];
 const url="https://aisupports.cc/"+slug;
 const service=["hokkaido-ai","ai-agent","ai-consulting"].includes(slug);
 const entity=slug==="ai-faq"?{"@type":"FAQPage",mainEntity:sections.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}:service?{"@type":"Service",provider:{"@id":"https://aisupports.cc/#organization"},areaServed:{"@type":"AdministrativeArea",name:"北海道"},serviceType:title}:{"@type":"WebPage",publisher:{"@id":"https://aisupports.cc/#organization"}};
 const json={"@context":"https://schema.org","@graph":[{...entity,name:title,description:lead,url},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"AISupports",item:"https://aisupports.cc/"},{"@type":"ListItem",position:2,name:title,item:url}]}]};
 return <main className="topic">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(json).replace(/</g,"\\u003c")}}/>
 <style>{`.topic{max-width:940px;margin:auto;padding:clamp(40px,7vw,100px) 6% 80px;overflow-wrap:anywhere}.topic a{color:#144fd4;text-decoration:underline;text-underline-offset:4px}.topic h1{font-size:clamp(29px,4.3vw,50px);letter-spacing:-.04em;line-height:1.4;margin:26px 0}.topic header p{font-size:clamp(16px,2vw,20px);color:#35475c}.topic section{margin:36px 0;border-top:1px solid #dae1ee}.topic h2{font-size:clamp(20px,2.4vw,26px);line-height:1.5;margin:24px 0 10px}.topic section p{margin:0}.topic aside{margin-top:36px;padding:24px;background:#eff5ff;border-radius:18px}.topic aside h2{margin:0 0 12px}.topic nav{display:flex;gap:12px 22px;flex-wrap:wrap;font-size:14px;margin-top:32px}.topic .go{display:inline-block;background:#144fd4;color:white;padding:10px 19px;border-radius:40px;text-decoration:none;margin-right:16px}`}</style>
 <header><Link href="/">AISupports</Link>　／　北海道の中小企業向け
 <h1>{title}</h1><p>{lead}</p></header>
 {sections.map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}
 {slug==="ai-consulting" && <section><h2>業種別に見る、AIに任せる作業と人の判断</h2>
 <p><Link href="/retail-ai">食品スーパー</Link>では、売上や粗利の集計結果から、前週と差が大きい部門をAIが文章で報告します。店長は特売や欠品の有無を確認して、翌日の発注量を決めます。</p>
 <p><Link href="/manufacturing-ai">製造業</Link>では、検査記録からAIが不具合の種類と発生箇所を抜き出します。担当者は元の記録と照合し、出荷の可否を判断します。</p>
 <h2>費用に見合うかを計算するには？</h2><p>例えば、月300件の処理が確認込みで1件10分から6分になれば、月20時間の短縮です。人件費を1時間2,000円と仮定すると月4万円分の作業時間に相当します。ここから利用料や保守費を引き、初期費用を回収できるかを検討します。これは試算例です。</p>
 <p><Link href="/ai-cost">初期費用と月額料金の内訳</Link>　<Link href="/case-studies">実際の導入事例</Link></p></section>}
 <Link href={href}>{label} →</Link>
 <aside><h2>どの業務から始めるか、相談しませんか？</h2>
 <p>札幌のAISupportsが、作業の頻度と確認の手間を伺い、最初に試す範囲を一緒に決めます。</p>
 <Link className="go" href="/guide#contact">無料で相談する</Link> <a href="/#demo">自社URLで試す →</a></aside>
 <nav aria-label="関連ページ">{(Object.keys(topics) as Topic[]).filter(k=>k!==slug).map(k=><Link key={k} href={"/"+k}>{topics[k][0].split(/[？｜]/)[0]}</Link>)}<Link href="/case-studies">導入実績</Link><Link href="/magazine">AI実践マガジン</Link></nav>
 </main>
}