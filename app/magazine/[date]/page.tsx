import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMagazineIssue, magazineIssues } from "../../data/magazineIssues";
import MagazineEdition from "../MagazineEdition";
import Magazine20261107 from "../Magazine20261107";
import Magazine20261125 from "../Magazine20261125";
import Magazine20261128 from "../Magazine20261128";
import "../magazine.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return magazineIssues.map((issue) => ({ date: issue.date }));
}

type Props = { params: Promise<{ date: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { date } = await params;
  const issue = getMagazineIssue(date);
  if (!issue) return {};
  const title = `${issue.title} | AI実践マガジン | AISupports`;
  const path = `/magazine/${issue.date}`;
  return {
    title,
    description: issue.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: `https://aisupports.cc${path}`,
      title,
      description: issue.description,
      siteName: "AISupports",
      locale: "ja_JP",
    },
    twitter: { card: "summary", title, description: issue.description },
  };
}

export default async function MagazineIssuePage({ params }: Props) {
  const { date } = await params;
  const issue = getMagazineIssue(date);
  if (!issue) notFound();
  return (
    <>
      <div className="issue-bar">
        <nav className="issue-nav" aria-label="マガジンの移動">
          <Link href="/magazine">← AI実践マガジン一覧</Link>
          <span>{issue.date.replaceAll("-", "/")} 号</span>
        </nav>
      </div>
      {date === "2026-12-10" ? (
        <Magazine20261210 />
      ) : date === "2026-11-28" ? (
        <Magazine20261128 />
      ) : date === "2026-11-25" ? (
        <Magazine20261125 />
      ) : date === "2026-11-07" ? (
        <Magazine20261107 />
      ) : (
        <MagazineEdition />
      )}
      <div className="issue-end">
        <nav className="issue-nav" aria-label="バックナンバーへの移動">
          <Link href="/magazine">最新号・バックナンバーを見る →</Link>
        </nav>
      </div>
    </>
  );
}

function Magazine20261210() {
  return (
    <main className="magx">
      <article className="magx-inner">
        <header className="magx-masthead">
          <p className="magx-kicker">AI PRACTICE MAGAZINE</p>
          <h1 className="magx-title">惣菜の廃棄を減らすAI活用。地域スーパーは何から始める？</h1>
          <p className="magx-standfirst">夕方に売れ残る弁当がある一方、早い時間に売り切れる商品もある。惣菜の製造数は、前週の売上だけでは決めにくいものです。天気や来店客数が変わると、同じ曜日でも売れ方は変わります。</p>
        </header>
        <section className="magx-feature">
          <h2>バロー20店舗の実証で分かったこと</h2>
          <p>日本気象協会とソフトバンクは、バローホールディングスと中部フーズの協力のもと、惣菜部門でAIを活用した実証を行いました。販売実績や気象・人流データを使って需要を予測し、生産・発注計画や値引き判断に活用。比較対象の店舗に対し、食品廃棄量は12.6％減、発注・計画の作業時間は36.5％減、売上総利益は4.1％増と公表されています。</p>
          <p>これは2026年1月23日〜3月12日の実証結果です。複数の施策を組み合わせた結果なので、需要予測だけで同じ効果が出るとは限りません。</p>
        </section>
        <section>
          <div className="magx-section-head"><h2>自店で試すなら、まず1店舗・1部門から</h2></div>
          <ol>
            <li><strong>売上と廃棄を並べる。</strong> 弁当など対象商品を絞り、販売数・製造数・廃棄数・値引き・欠品を記録します。曜日や販促の有無も残します。</li>
            <li><strong>製造数の提案だけ試す。</strong> AIの提案と担当者の判断を並べ、現場が最終決定します。いきなり自動で発注や値引きはしません。</li>
            <li><strong>廃棄と欠品をセットで比べる。</strong> 廃棄が減っても、作る量を減らしすぎて欠品が増えたら見直しです。粗利と作業時間も合わせて確認します。</li>
          </ol>
          <p>最初の一歩は、AIを導入する前に、<strong>「何個作って、何個売れて、何個残ったか」を同じ表で見られるようにすること</strong>です。そこまで揃うと、どの商品に予測を使うと役立つか、現場と話し合えます。</p>
        </section>
        <aside className="magx-policy">
          <p>出典：<a href="https://www.jwa.or.jp/news/2026/08/43478/">日本気象協会の実証発表</a>・<a href="https://www.softbank.jp/business/news/2026/0819-01">ソフトバンクの実証発表</a>（2026年8月19日）。</p>
        </aside>
      </article>
    </main>
  );
}
