import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb, { breadcrumbJsonLd, type Crumb } from "../components/Breadcrumb";

const DESCRIPTION =
  "海外と日本の中小企業がAIで何を変えたのかを17件紹介。予約受付、問い合わせ対応、見積り、需要予測、文章生成など、業務を1つに絞って小さく始めた事例と、出典に報告された数字をまとめました。";

const NOTE_PAID_ARTICLE_URL = "https://note.com/risu_ai/n/n94b4fb113124";

export const metadata: Metadata = {
  title: "中小企業のAI活用17事例｜何をして、どれだけ変わったか | AISupports",
  description: DESCRIPTION,
  alternates: { canonical: "/sme-ai-cases" },
  openGraph: {
    type: "website",
    url: "https://aisupports.cc/sme-ai-cases",
    title: "中小企業のAI活用17事例｜何をして、どれだけ変わったか",
    description: DESCRIPTION,
    siteName: "AISupports",
    locale: "ja_JP",
  },
};

const crumbs: Crumb[] = [
  { name: "ホーム", path: "/" },
  { name: "中小企業のAI活用17事例", path: "/sme-ai-cases" },
];

const cases = [
  {
    industry: "歯科医院",
    title: "AI受付で無断キャンセルを減らす",
    summary:
      "予約受付、リマインド、キャンセル待ちの補充をAIエージェントに任せた事例。無断キャンセル率は15%から6%へ下がり、予約業務の時間は80%減ったと報告されています。",
  },
  {
    industry: "EC事業者",
    title: "AIサポートで問い合わせ対応を効率化",
    summary:
      "注文状況、返品、交換など、繰り返しの多い問い合わせをAIが受け、複雑な案件だけ人が対応。サポート費用は月12,000ドルから7,500ドルへ下がったと報告されています。",
  },
  {
    industry: "コンサルティング",
    title: "見込み客への即時対応と選別",
    summary:
      "問い合わせへの返信と条件確認、面談予約までを自動化。返信時間は18時間から60秒になり、有望な商談の予約が40%増えたと報告されています。",
  },
  {
    industry: "飲食店",
    title: "AI電話応対からオンライン注文へ",
    summary:
      "電話に出られない時間もAIが応対し、注文用リンクを送る仕組み。オンライン注文数が132%増えたというベンダー公表値があります。",
  },
  {
    industry: "セキュリティMSP",
    title: "インシデントの初期対応を自動化",
    summary:
      "定型的な調査と対応案の作成をAIに任せ、人は承認と判断に集中。対応速度60倍、1件あたりのコスト93%減というベンダー公表値があります。",
  },
  {
    industry: "ブティック小売",
    title: "繰り返しの問い合わせを減らす",
    summary:
      "商品や配送に関する定型質問をAIサポートで受け止めた事例。繰り返しの問い合わせが67%減り、月約1,000ドルの人件費削減につながったと報告されています。",
  },
  {
    industry: "会計事務所",
    title: "メール返信と報告書作成を自動化",
    summary:
      "顧客対応の文章作成と報告書の要約をAIに任せた事例。週9時間を回収し、返信時間は70%短縮されたと報告されています。",
  },
  {
    industry: "清掃フランチャイズ",
    title: "メッセージアプリで予約受付",
    summary:
      "WhatsAppとカレンダーを連携し、予約受付を自動化。3か月で400件以上の予約を獲得し、取り逃しは38%から9%へ下がったと報告されています。",
  },
  {
    industry: "製造業",
    title: "90日で業務とシステムを整理",
    summary:
      "未整理だったシステムと外注業務を見直し、監視と通知の仕組みを構築。年間431,000ドルの節約と、100万ドル超の売上パイプライン開拓が報告されています。",
  },
  {
    industry: "清掃会社",
    title: "AI受付で電話の取り逃しを防ぐ",
    summary:
      "商業清掃会社Echo JanitorialがAI受付を導入した事例。月99ドルのツールで、人が対応すれば月約4,000ドル相当と推計される受付業務をカバーしたと報告されています。",
  },
  {
    industry: "広告運用",
    title: "代理店業務をAIで内製化",
    summary:
      "広告の企画と文章作成にClaudeを使い、月5,000ドルの代理店契約を解約。リード単価は20〜60ドルから10ドル未満へ下がったと経営者が報告しています。",
  },
  {
    industry: "ゑびや",
    title: "AI需要予測で来客数と注文を予測",
    summary:
      "天候、近隣ホテルの宿泊人数、過去の売上などから需要を予測。導入から5年で売上5倍、利益率10倍、従業員の有給取得率80%以上になったと報告されています。",
  },
  {
    industry: "プラポート",
    title: "図面からAIが見積りを支援",
    summary:
      "図面をもとに加工難易度を判断し、見積り作成を支援する仕組みを自社開発。通常1〜2日かかる見積り回答を、最短10分まで短縮したと報告されています。",
  },
  {
    industry: "城南電機工業",
    title: "AIで受注数量の予測精度を上げる",
    summary:
      "発注内示数と実際の納入数のずれを減らすため、受注数量予測にAIを活用。予測誤差率は最大52%から24%へ改善したと報告されています。",
  },
  {
    industry: "金属部品製造",
    title: "過去見積りを検索して下書きを生成",
    summary:
      "自社の見積データベースと生成AIを連携し、類似案件を探して見積書の下書きを作成。作成時間は1件15分から3分へ短縮されたと報告されています。",
  },
  {
    industry: "不動産仲介",
    title: "物件紹介文をAIで生成",
    summary:
      "物件スペックを入力すると紹介文を生成し、担当者が確認して掲載。作業時間は80%減り、問い合わせ数は38%増えたと報告されています。",
  },
  {
    industry: "アパレルEC",
    title: "商品説明文をモール別に一括生成",
    summary:
      "商品写真とスペックをもとに、販売先ごとの文体で説明文を生成。月20万円の外注費がAPI費用約8,000円になり、掲載までの期間も短縮されたと報告されています。",
  },
];

const sources = [
  {
    name: "Heck Holdings「5 Small Businesses That Deployed AI Agents」",
    url: "https://www.heckholdings.com/blog/ai-agent-case-studies-smb/",
  },
  {
    name: "Doolly「AI Agents for SMBs: Real ROI vs Enterprise Software 2026」",
    url: "https://www.doolly.com/blog/ai-agents-for-smbs-real-roi-vs-enterprise-software-2026",
  },
  {
    name: "Staas Fund「$431K Back on the P&L in 90 Days」",
    url: "https://www.staas.fund/case-studies/ai-enablement-legacy-manufacturer/",
  },
  {
    name: "AI Business Plays「How small businesses use AI to save money」",
    url: "https://aibusinessplays.com/plays/save-money/",
  },
  {
    name: "ソリマチ「中小企業のAI活用事例3選」",
    url: "https://sorimachi.co.jp/column/gadget/20241228_01/",
  },
  {
    name: "SARVEST「生成AIで業務効率化した企業事例5選」",
    url: "https://www.sarvest.jp/blog/ai-business-efficiency-cases",
  },
];

function PaidArticleCta() {
  if (!NOTE_PAID_ARTICLE_URL) {
    return (
      <aside className="cta-box" data-r>
        <p className="kicker">深掘り完全版</p>
        <h2>ツール・費用・期間・再現手順まで読む</h2>
        <p>
          noteの有料版では、各事例で使ったツール、誰が構築したか、金額、期間、出典を遡った「正体」、自社で再現する手順まで整理しています。購入者特典としてPDF・Word・Googleドキュメント版・図解21枚も付きます。
        </p>
        <span className="btn btn-light" aria-disabled="true">
          note有料版は準備中
        </span>
      </aside>
    );
  }

  return (
    <aside className="cta-box" data-r>
      <p className="kicker">深掘り完全版</p>
      <h2>ツール・費用・期間・再現手順まで読む</h2>
      <p>
        noteの有料版では、各事例で使ったツール、誰が構築したか、金額、期間、出典を遡った「正体」、自社で再現する手順まで整理しています。購入者特典としてPDF・Word・Googleドキュメント版・図解21枚も付きます。
      </p>
      <a
        className="btn btn-light"
        href={NOTE_PAID_ARTICLE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        noteで深掘り完全版を読む（12月13日23:30まで500円／通常980円）
      </a>
    </aside>
  );
}

export default function SmeAiCasesPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
      />
      <div className="wrap">
        <header className="pg-head">
          <div data-head>
            <Breadcrumb items={crumbs} />
          </div>
          <p className="kicker" data-head>
            中小企業のAI活用事例
          </p>
          <h1 data-head>中小企業がAIで成果を出した17の事例</h1>
          <p className="p-lead" data-head>
            海外と日本の中小企業が、予約受付、問い合わせ対応、見積り、需要予測、文章生成など、1つの業務に絞ってAIを入れた事例をまとめました。ここでは「何をして、どれだけ変わったか」を無料で紹介します。
          </p>
          <p className="meta-date" data-head>
            数字は各出典の報告値です。自己申告やベンダー公表値を含み、同じ効果を保証するものではありません。
          </p>
        </header>

        <PaidArticleCta />

        <section className="sec" style={{ paddingBottom: 0 }}>
          <p className="kicker" data-head>
            無料版
          </p>
          <h2 className="h2" data-head>
            17事例の概要
          </h2>
          <ul className="rows" data-list>
            {cases.map((item, index) => (
              <li key={item.title}>
                <div className="row">
                  <span className="ind">
                    {String(index + 1).padStart(2, "0")}｜{item.industry}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                  </div>
                  <span className="arr" aria-hidden="true">
                    →
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="sec">
          <p className="kicker" data-head>
            共通点
          </p>
          <h2 className="h2" data-head>
            成果が出た会社に共通する3つのこと
          </h2>
          <div className="hl" data-list>
            <div className="hl-card">
              <p className="lb">01</p>
              <p className="a">1つの業務に絞る</p>
              <p>見積り、予約、問い合わせなど、繰り返しが多く測りやすい業務から始めています。</p>
            </div>
            <div className="hl-card">
              <p className="lb">02</p>
              <p className="a">小さく始める</p>
              <p>月数千円から数万円のツールやAPI連携で試し、成果が出てから広げています。</p>
            </div>
            <div className="hl-card">
              <p className="lb">03</p>
              <p className="a">数字で測る</p>
              <p>導入前後の時間、件数、コストを比べ、効いたかどうかを確かめています。</p>
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <p className="kicker" data-head>
            有料版で読めること
          </p>
          <h2 className="h2" data-head>
            概要の先にある「どうやったか」
          </h2>
          <table className="rtable" data-r>
            <tbody>
              <tr>
                <th>ツールと構築方法</th>
                <td className="bf">市販SaaSか、受注開発か、社内構築かを出典まで遡って確認</td>
              </tr>
              <tr>
                <th>金額と期間</th>
                <td className="bf">初期費用、月額、導入期間。出典にない項目は「不明」と明記</td>
              </tr>
              <tr>
                <th>数字の出どころ</th>
                <td className="bf">実名事例、ベンダー公表値、匿名事例、モデル計算を区別</td>
              </tr>
              <tr>
                <th>再現手順</th>
                <td className="bf">日本の会社で同じ仕組みを作る場合の進め方と注意点</td>
              </tr>
              <tr>
                <th>購入者特典</th>
                <td className="bf">PDF・Word・Googleドキュメント版と図解21枚</td>
              </tr>
            </tbody>
          </table>
          <div style={{ marginTop: 56 }}>
            <PaidArticleCta />
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <p className="kicker" data-head>
            出典
          </p>
          <h2 className="h2" data-head>
            数字の出典
          </h2>
          <ul className="rows" data-list>
            {sources.map((source) => (
              <li key={source.url}>
                <div className="row">
                  <span className="ind">出典</span>
                  <div>
                    <h3>
                      <a href={source.url} target="_blank" rel="noopener noreferrer">
                        {source.name}
                      </a>
                    </h3>
                  </div>
                  <span className="arr" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <p className="ag-note" data-r>
            <strong>数字の扱いについて。</strong>
            本ページの数字は、出典記事やベンダーが報告した値です。匿名事例や自己申告を含むため、導入すれば同じ結果になることを保証するものではありません。有料版では、数字の確からしさと出典の限界も事例ごとに明記しています。
          </p>
          <p style={{ marginTop: 32 }}>
            <Link className="tlink" href="/#contact">
              自社でAI化できる業務を相談する <span>→</span>
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
