import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI・DX業務診断 | AISupports",
  description: "中小企業向け。1つの業務課題を30分のオンライン面談で整理し、AI活用の優先順位と改善ロードマップを提案します。",
  alternates: { canonical: "/dx-diagnosis" },
  // 販売条件・決済・計測を確認後、公開時に解除する。
  robots: { index: false, follow: false },
};

const pains = [
  ["01 / 集計・転記", "Excelの集計が毎日発生する", "CSVや既存システムの情報を生かし、手作業を減らせる工程を整理。"],
  ["02 / 経営判断", "売上や利益がすぐ分からない", "必要な指標とデータを整理し、見える化の進め方を検討。"],
  ["03 / AI・DX", "AIを何に使えばよいか分からない", "業務の目的と制約から、AIが向く工程と向かない工程を切り分け。"],
];

const outputs = [
  ["課題の整理", "対象業務・現在の手順・ボトルネックを確認します。"],
  ["改善案と優先順位", "候補となる方法を、効果・難易度・前提条件から比較します。"],
  ["導入費用の目安", "必要な情報がそろう範囲で概算を示し、不明点は明記します。"],
  ["簡易ロードマップ", "最初の一歩、検証方法、次に必要な作業をPDFにまとめます。"],
];

export default function DxDiagnosisPage() {
  return (
    <main>
      <div className="wrap">
        <header className="pg-head">
          <p className="kicker">AI SUPPORTS / BUSINESS DIAGNOSIS</p>
          <h1>AIを入れる前に、<br />変えるべき業務を見つける。</h1>
          <p className="p-lead">中小企業・個人事業主向けのAI・DX業務診断。今ある仕組みを生かしながら、あなたの課題に合った改善方法を一緒に整理します。</p>
          <div style={{display:"flex", flexWrap:"wrap", gap:14, marginTop:28}}>
            <a href="#diagnosis-plan" className="btn btn-ink">診断内容・料金を見る</a>
            <Link href="/#contact" className="tlink">無料で事前相談する →</Link>
          </div>
          <ul className="techs" aria-label="対象業務" style={{marginTop:24}}>
            {["業務自動化","Excel・CSV","売上分析","AI導入","小売・サービス業"].map(x=><li key={x}>{x}</li>)}
          </ul>
        </header>
      </div>

      <section className="sec" style={{paddingTop:24,paddingBottom:64}} aria-labelledby="diagnosis-pains">
        <div className="wrap">
          <p className="kicker">YOUR CHALLENGES</p>
          <h2 className="h2" id="diagnosis-pains">こんな課題から始められます。</h2>
          <div className="vgrid">
            {pains.map(([n,title,detail])=><article className="v" key={n}><span className="n">{n}</span><h3>{title}</h3><p>{detail}</p></article>)}
          </div>
        </div>
      </section>

      <section className="sec" id="diagnosis-plan" style={{background:"var(--bg2)",padding:"64px 0"}} aria-labelledby="diagnosis-price">
        <div className="wrap">
          <p className="kicker">FIXED PRICE / ONE-TIME</p>
          <h2 className="h2" id="diagnosis-price">まず1つの業務を診断。</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,320px),1fr))",gap:24,marginTop:32}}>
            <article style={{background:"var(--ink)",color:"#fff",borderRadius:20,padding:"clamp(24px,4vw,40px)"}}>
              <p style={{margin:0,color:"#e7c88c",fontSize:13,letterSpacing:".08em"}}>AI・DX 業務診断</p>
              <p style={{margin:"12px 0 0",fontSize:"clamp(38px,6vw,64px)",fontWeight:500,lineHeight:1.2}}>9,800<span style={{fontSize:19}}> 円</span></p>
              <p style={{fontSize:14,color:"#e4e4e4"}}>税込予定価格 / 1回 / 自動更新なし</p>
              <ul style={{paddingLeft:20,lineHeight:2}}>
                <li>1事業者・1業務課題</li>
                <li>オンラインヒアリング30分</li>
                <li>簡易改善レポート（PDF）</li>
              </ul>
              <p style={{fontSize:14,color:"#e4e4e4"}}>現在、販売準備中です。事前のご相談は無料で、申し込みや支払いは発生しません。</p>
              <Link href="/#contact" className="btn btn-light">事前相談する</Link>
            </article>
            <article style={{background:"var(--card)",border:"1px solid var(--line)",borderRadius:20,padding:"clamp(24px,4vw,36px)"}}>
              <h3 style={{marginTop:0,fontSize:23}}>診断でお渡しするもの</h3>
              {outputs.map(([title,detail],i)=><div key={title} style={{borderTop:"1px solid var(--line)",padding:"13px 0"}}><strong>{String(i+1).padStart(2,"0")} / {title}</strong><p style={{margin:"4px 0 0",color:"var(--sub)",fontSize:14}}>{detail}</p></div>)}
            </article>
          </div>
          <p style={{color:"var(--sub)",fontSize:14,marginTop:24}}>診断はシステム構築・詳細設計・実データ分析・運用代行を含みません。追加の支援は別途お見積もりし、ご希望の場合のみ契約します。</p>
        </div>
      </section>

      <section className="sec" style={{padding:"64px 0"}} aria-labelledby="diagnosis-flow">
        <div className="wrap">
          <p className="kicker">HOW IT WORKS</p>
          <h2 className="h2" id="diagnosis-flow">相談から、実行できる計画へ。</h2>
          <div className="vgrid">
            {[
              ["01","事前確認","対象業務と診断範囲を確認。無料相談では方向性と適合性を確認します。"],
              ["02","有料診断","条件の合意・決済後、オンラインで業務の流れや制約をヒアリング。"],
              ["03","レポート","改善候補、優先順位、費用目安、次のステップをPDFでお渡しします。"],
            ].map(([n,title,detail])=><article className="v" key={n}><span className="n">{n}</span><h3>{title}</h3><p>{detail}</p></article>)}
          </div>
          <p style={{color:"var(--sub)",fontSize:14}}>お申し込み前に提供日程、キャンセル・返金条件を明示します。初回相談で顧客情報、売上実績、認証情報などの機密データを送る必要はありません。</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:16,marginTop:24}}>
            <Link className="tlink" href="/retail-profit-analytics">売上・粗利・PL分析の支援内容 →</Link>
            <Link className="tlink" href="/#ai-agent">AIエージェント・業務自動化 →</Link>
          </div>
        </div>
      </section>

      <section className="sec" style={{background:"var(--bg2)",padding:"48px 0"}} aria-labelledby="diagnosis-faq">
        <div className="wrap">
          <p className="kicker">FAQ</p>
          <h2 className="h2" id="diagnosis-faq">よくあるご質問</h2>
          <div style={{marginTop:24}}>
            {[
              ["無料相談との違いは？","無料相談は課題の概要と対応可否を確認する場です。有料診断は対象業務を絞った面談と簡易改善レポートを提供します。"],
              ["AIツールの契約は必要ですか？","診断のために新たなAIツールを契約する必要はありません。必要な場合は候補と費用を提案します。"],
              ["診断後に必ず開発を依頼する必要がありますか？","ありません。診断のみのご利用が可能です。実装支援はご希望に応じ別途ご提案します。"],
              ["対応地域は？","オンラインで全国からご相談いただけます。"],
            ].map(([q,a])=><details key={q} style={{borderBottom:"1px solid var(--line)",padding:"15px 0"}}><summary style={{cursor:"pointer",fontWeight:500}}>{q}</summary><p style={{color:"var(--sub)",margin:"10px 0 0"}}>{a}</p></details>)}
          </div>
          <div style={{marginTop:24,display:"flex",gap:16,flexWrap:"wrap",fontSize:13}}>
            <Link href="/terms">利用規約</Link><Link href="/privacy">プライバシーポリシー</Link><Link href="/tokushoho">特定商取引法に基づく表記</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
