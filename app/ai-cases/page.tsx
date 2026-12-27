import Link from "next/link";
import type { Metadata } from "next";
import cases from "../data/aiCases.json";

export const metadata: Metadata = {
  title: "中小企業のAI・DX活用事例集｜建設・小売・不動産29事例 - AISupports",
  description:
    "中小企業のAI・DX活用事例集。建設・小売・不動産の29事例を、課題・施策・効果の数字・出典付きで掲載しています。公開情報に基づく他社事例で、自社の実績ではありません。",
  alternates: { canonical: "/ai-cases" },
  openGraph: {
    type: "website",
    url: "https://aisupports.cc/ai-cases",
    title: "中小企業のAI・DX活用事例集｜建設・小売・不動産29事例",
    description:
      "建設・小売・不動産の29事例を、課題・施策・効果の数字・出典付きで掲載。",
    siteName: "AISupports",
    locale: "ja_JP",
  },
};

type CaseItem = (typeof cases)[number];
const industries = ["建設", "小売", "不動産"] as const;

const faqs = [
  {
    q: "中小企業はAIをどこから始めるべきですか。",
    a: "事例では、請求書入力、発注、報告書作成、見積作成など、毎週繰り返す定型業務から始めて効果が出ている会社が多く見られます。まず1つの業務で時間削減を測る進め方が現実的です。",
  },
  {
    q: "AI・DXの効果はどれくらい出ますか。",
    a: "事例ごとに差があります。発注時間の50%削減、報告書作成が約35時間から約1時間、請求書入力の9割自動化など、出典付きの数字を各事例に掲載しています。同じ効果を保証するものではありません。",
  },
  {
    q: "この事例集はAISupportsの実績ですか。",
    a: "いいえ。公的資料・企業公式発表など公開情報に基づく他社事例集です。自社の導入事例は別ページに掲載しています。",
  },
  {
    q: "自社に合う施策を知るにはどうすればよいですか。",
    a: "トップページのURL診断で、自社サイトのURLを入れると課題と解決の方向性の下書きが出ます。そのうえで無料相談で具体化できます。",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "中小企業のAI・DX活用事例集",
      description:
        "建設・小売・不動産の29事例を、課題・施策・効果の数字・出典付きで掲載。",
      numberOfItems: cases.length,
      itemListElement: cases.map((c: CaseItem, i: number) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${c.company}（${c.industry}）`,
        url: c.source_url,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function AiCasesPage() {
  return (
    <main className="legal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="pg-head">
        <p className="kicker" data-head>AI・DX CASES</p>
        <h1 data-head>中小企業のAI・DX活用事例集</h1>
        <p className="upd" data-head>
          建設・小売・不動産の29事例を、課題・施策・効果の数字・出典付きで掲載しています。
        </p>
      </header>

      <p className="intro" data-r>
        本ページは、公的資料・企業公式発表など公開情報に基づく他社事例集です。AISupportsの実績ではありません。効果の数字は各出典の記載どおりで、同じ効果を保証するものではありません。
      </p>

      {industries.map((industry) => (
        <section className="lsec" key={industry}>
          <h2>{industry}（{cases.filter((c: CaseItem) => c.industry === industry).length}事例）</h2>
          {cases
            .filter((c: CaseItem) => c.industry === industry)
            .map((c: CaseItem) => (
              <article key={c.id} style={{ marginBottom: "2rem" }}>
                <h3>{c.company}（{c.region}・従業員{c.employees}）</h3>
                <p><strong>課題：</strong>{c.challenge}</p>
                <p><strong>施策：</strong>{c.measure}</p>
                <p><strong>効果：</strong>{c.effect}</p>
                <p>
                  出典（{c.source_grade}・{c.checked_date}確認）：
                  <a href={c.source_url} target="_blank" rel="noopener noreferrer">{c.source_url}</a>
                </p>
              </article>
            ))}
        </section>
      ))}

      <section className="lsec">
        <h2>よくある質問</h2>
        {faqs.map((f) => (
          <article key={f.q} style={{ marginBottom: "1.5rem" }}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </article>
        ))}
      </section>

      <section className="lsec">
        <h2>自社の課題と解決法を知りたい場合</h2>
        <p>
          自社サイトのURLを入れると、課題と解決の方向性の下書きが出ます。
        </p>
        <p>
          <Link className="tlink" href="/#diagnosis">URL診断を試す →</Link>
        </p>
      </section>

      <div className="back">
        <Link className="tlink" href="/">← トップページに戻る</Link>
      </div>
    </main>
  );
}
