import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FDM（マーケティング部門のAIエージェント化）｜札幌企業向け - AISupports",
  description:
    "FDMは、会社のマーケティング部門に入り込み、AIエージェントで仕事の仕組みそのものを作り替えるマーケターです。広告・LP・SNS・CRM・レポートの定型業務を分解し、その会社が使うAIを駆使して仕組みを作り、社内の人が回せる形にして渡します。札幌企業向け。1業務の仕組み構築55,000円から、月額支援49,800円から。",
  alternates: { canonical: "/fdm" },
  openGraph: {
    type: "website",
    url: "https://aisupports.cc/fdm",
    title: "FDM（マーケティング部門のAIエージェント化）｜札幌企業向け - AISupports",
    description:
      "広告・LP・SNS・CRM・レポートの定型業務をAIエージェント化し、社内で回る仕組みにして渡します。1業務55,000円から、月額支援49,800円から。",
    siteName: "AISupports",
    locale: "ja_JP",
  },
};

const areas = [
  { n: "01", title: "広告", text: "素材のたたき台、配信結果の集計、改善案の下書き。試行回数を増やし、判断は人が行います。" },
  { n: "02", title: "LP・サイト", text: "訴求の整理、原稿の下書き、問い合わせ導線の点検。公開前の確認は人が行います。" },
  { n: "03", title: "SNS", text: "投稿案、素材の下書き、反応の集計。毎回ゼロから考える負担を減らします。" },
  { n: "04", title: "CRM・顧客フォロー", text: "問い合わせ対応の下書き、フォロー漏れの検出、顧客ごとの記録整理。漏らさない仕組みにします。" },
  { n: "05", title: "レポート", text: "数字の集計から要約までを自動化し、人は判断と次の打ち手に集中します。" },
];

const steps = [
  { no: "01", title: "業務を分解する", text: "マーケティング部門に入り、広告・LP・SNS・CRM・レポートのうち、毎回手でやっている定型業務を洗い出します。" },
  { no: "02", title: "1業務だけ作る", text: "効果が見えやすい1業務を選んで、その会社が使うAIを駆使してAIエージェント化します。自社の道具を押し込みません。" },
  { no: "03", title: "回せる形で渡す", text: "手順、プロンプト、承認線、壊れた時の直し方を残し、社内の人が回せる形にして渡します。" },
  { no: "04", title: "数字で振り返る", text: "作業時間、反応率、商談数など、売上につながる指標で振り返り、次の業務へ広げるか決めます。" },
];

export default function Page() {
  return (
    <main id="top">
      <section className="sec" aria-labelledby="fdm-h">
        <div className="wrap">
          <p className="kicker" data-r>FDM — Forward Deployed Marketer</p>
          <h1 className="h2" id="fdm-h" data-lines>
            <span className="ln">マーケティング部門に入り、</span>
            <span className="ln">仕事の仕組みを作り替える。</span>
          </h1>
          <p className="p-lead" data-r>
            FDMは、会社のマーケティング部門に入り込み、AIエージェントで仕事の仕組みそのものを作り替えるマーケターです。
            助言だけではなく、動く仕組みを作って、社内の人が回せる形にして渡します。札幌の企業を中心に対応します。
          </p>
          <p className="p-lead" data-r>
            AIを入れたのに売上につながらないのは、道具を配っただけで仕事の流れが変わっていないからです。
            広告、LP、SNS、CRM、レポート。これまで人間が毎回手でやっていた定型業務を分解し、AIエージェントに任せられる形に組み直します。
          </p>
          <div data-r style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32 }}>
            <a className="btn btn-ink" href="/guide#contact">FDMを相談する</a>
            <a className="btn btn-line" href="#pricing">料金を見る</a>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="fdm-areas" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker" data-r>What we rebuild</p>
          <h2 className="h2" id="fdm-areas" data-lines><span className="ln">作り替えるのは、</span><span className="ln">この5つの定型業務です。</span></h2>
          <div className="svc-list">
            {areas.map((a) => (
              <div className="svc" data-r key={a.n}>
                <span className="n">{a.n}</span>
                <h3>{a.title}</h3>
                <div><p>{a.text}</p></div>
              </div>
            ))}
          </div>
          <p className="p-lead" data-r>
            使うAIは、その会社が使うAIです。現場の環境に合わせて仕組みを作ります。
            売上を伸ばす手法は、作業を速くすることではありません。問い合わせ対応を速くする、顧客フォローを漏らさない、
            広告素材の試行回数を増やす、数字を見て判断を速くする。この4つです。
          </p>
        </div>
      </section>

      <section className="sec process" aria-labelledby="fdm-process">
        <div className="wrap">
          <p className="kicker" data-r>Process</p>
          <h2 className="h2" id="fdm-process" data-lines><span className="ln">小さく作って、</span><span className="ln">現場で育てる。</span></h2>
          <div className="pgrid">
            {steps.map((s) => (
              <div className="ps" data-r key={s.no}><span className="n">{s.no}</span><h3>{s.title}</h3><p>{s.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="pricing" aria-labelledby="fdm-pricing" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker" data-r>Pricing</p>
          <h2 className="h2" id="fdm-pricing" data-lines><span className="ln">料金は、</span><span className="ln">明確にします。</span></h2>
          <div className="svc-list">
            <div className="svc" data-r>
              <span className="n">01</span>
              <h3>1業務の仕組み構築<small>入口</small></h3>
              <div>
                <p><strong>55,000円から</strong>（税別）</p>
                <ul className="svc-points">
                  <li>対象は1業務。範囲を先に決めてから作ります</li>
                  <li>その会社が使うAIで構築します</li>
                  <li>手順・プロンプト・承認線を残して渡します</li>
                </ul>
              </div>
            </div>
            <div className="svc" data-r>
              <span className="n">02</span>
              <h3>月額支援<small>次の業務へ広げる</small></h3>
              <div>
                <p><strong>月額49,800円から</strong>（税別）</p>
                <ul className="svc-points">
                  <li>現場に入って、次の業務へ仕組みを広げます</li>
                  <li>作業範囲を月ごとに決め、数字で振り返ります</li>
                  <li>成果報酬は付けません</li>
                </ul>
              </div>
            </div>
          </div>
          <p className="svc-note" data-r>
            金額は作業範囲により変わります。見積もりの前に、対象業務と範囲を一緒に決めます。売上や成果を約束するものではありません。
          </p>
          <div data-r style={{ marginTop: 36 }}>
            <a className="btn btn-ink" href="/guide#contact">まずは1業務、相談する</a>
          </div>
        </div>
      </section>
    </main>
  );
}

// FDM service page
