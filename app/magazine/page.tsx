import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../components/Breadcrumb";
import { magazineIssues } from "../data/magazineIssues";
import "./magazine.css";

const title = "AI実践マガジン | AISupports";
const description =
  "AIニュースを、現場で使える判断材料へ。一次出典と架空データの試行をもとに、仕事での使い方と確かめ方を紹介します。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/magazine" },
  openGraph: {
    type: "website",
    url: "https://aisupports.cc/magazine",
    title,
    description,
    siteName: "AISupports",
    locale: "ja_JP",
  },
  twitter: { card: "summary", title, description },
};

export default function MagazineIndexPage() {
  const [latest, ...backNumbers] = magazineIssues;
  return (
    <main className="magx">
      <div className="magx-inner">
        <div style={{ paddingTop: 18 }}>
          <Breadcrumb items={[
            { name: "ホーム", path: "/" },
            { name: "AI実践マガジン", path: "/magazine" },
          ]} />
        </div>
        <header className="magx-masthead">
          <p className="magx-kicker">AI PRACTICE MAGAZINE</p>
          <h1 className="magx-title">AI実践マガジン</h1>
          <p className="magx-standfirst">
            AIニュースを、現場で使える判断材料へ。一次出典をたどり、数字の前提を確かめる。ニュースと架空データの試行から、仕事へのヒントを届けます。
          </p>
          <div className="magx-dataline">
            <span>発行：AISupports（札幌）</span>
            <span>最新号：{latest.date.replaceAll("-", ".")}</span>
            <span>全{magazineIssues.length}号</span>
          </div>
        </header>

        <section aria-labelledby="magx-latest-heading">
          <div className="magx-feature">
            <p className="magx-cat">最新号</p>
            <h2 id="magx-latest-heading">
              <Link href={`/magazine/${latest.date}`}>{latest.title}</Link>
            </h2>
            <p className="magx-dek">{latest.description}</p>
            <p className="magx-meta">
              <span>{latest.date.replaceAll("-", ".")} 号</span>
              <span>出典・試行条件つき</span>
              <span>情報確認 {latest.verifiedAt.replaceAll("-", "/")}</span>
            </p>
            <Link className="magx-read" href={`/magazine/${latest.date}`}>
              この号を読む <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section aria-labelledby="magx-backnumbers-heading">
          <div className="magx-section-head">
            <h2 id="magx-backnumbers-heading">バックナンバー</h2>
            <span>BACK NUMBERS</span>
          </div>
          <ul className="magx-list">
            {backNumbers.map((issue) => (
              <li key={issue.date} className="magx-item">
                <div className="magx-item-date">
                  <time dateTime={issue.date}>{issue.date.replaceAll("-", ".")}</time>
                  <small>{issue.date.slice(0, 4)}年{Number(issue.date.slice(5, 7))}月号</small>
                </div>
                <div>
                  <h3>
                    <Link href={`/magazine/${issue.date}`}>{issue.title}</Link>
                  </h3>
                  <p>{issue.description}</p>
                  <p className="magx-meta">
                    <span>出典・試行条件つき</span>
                    <span>情報確認 {issue.verifiedAt.replaceAll("-", "/")}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <aside className="magx-policy">
          <h2>読むときの約束</h2>
          <p>企業発表の数値には条件を添え、事実と本誌の考察を分けます。試行は架空データによるもので、実在顧客の成果や効果を保証するものではありません。</p>
        </aside>
        <nav className="magx-more" aria-label="関連ページ">
          <Link href="/">AISupportsのサービスを見る <span aria-hidden="true">→</span></Link>
          <Link href="/#contact">自社のAI活用について相談する <span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </main>
  );
}
