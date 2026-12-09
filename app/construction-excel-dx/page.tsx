import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb, { breadcrumbJsonLd, type Crumb } from "../components/Breadcrumb";

const DESCRIPTION =
  "建設業の会社に残るExcel・紙の管理。二重入力、部署ごとのExcel分散、更新期限の属人化——「何をシステム化すべきか分からない」段階から、現場の声を聞きながら課題を整理し、優先順位をつける進め方を紹介します。";

export const metadata: Metadata = {
  title: "課題事例：建設業のExcel・紙管理を、どこからシステム化するか | AISupports",
  description: DESCRIPTION,
  alternates: { canonical: "/construction-excel-dx" },
  openGraph: {
    type: "article",
    url: "https://aisupports.cc/construction-excel-dx",
    title: "課題事例：建設業のExcel・紙管理を、どこからシステム化するか | AISupports",
    description: DESCRIPTION,
    siteName: "AISupports",
    locale: "ja_JP",
  },
};

const crumbs: Crumb[] = [
  { name: "ホーム", path: "/" },
  { name: "課題事例：建設業のExcel・紙管理", path: "/construction-excel-dx" },
];

export default function ConstructionExcelDxPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
      />
      <article>
        <div className="wrap">
          <header className="pg-head">
            <div data-head><Breadcrumb items={crumbs} /></div>
            <p className="kicker" data-head>課題事例</p>
            <h1 data-head>建設業のExcel・紙管理を、どこからシステム化するか</h1>
            <p className="p-lead" data-head>
              総務・経理にはシステムがあるのに、現場の業務はExcelと紙のまま。給与の二重入力、部署ごとのExcel分散、更新期限の属人化——「何をシステム化すべきか分からない」という段階から、現場の声を聞きながら課題を整理し、優先順位をつける進め方です。
            </p>
            <p className="meta-date" data-head>公開日：<time dateTime="2026-12-09">2026/12/09</time></p>
            <p data-head style={{ marginTop: 16, fontSize: 14, color: "var(--mute)" }}>
              この記事は、HiPro Directの公開募集（SH-037、掲載2026-11-09）をもとに匿名化した課題事例です。AISupportsの導入実績ではありません。応募は2026-12-09時点で終了しています。
            </p>
          </header>

          <div className="art">
            <div className="abody">
              <section aria-labelledby="c-challenge">
                <h2 id="c-challenge" data-r><span>01</span>課題</h2>
                <p data-r>
                  地方で建設業を中心に事業を展開する会社。総務・経理には勤怠・給与のシステムがある一方、その他の業務ではExcelや紙の管理が多く残っています。システムの更新をきっかけに会社全体の見直しを検討していますが、「何をシステム化すべきか」「どこから着手すべきか」という方向性を定めるところから支援を必要としている段階です。
                </p>
                <p data-r>
                  給与関連では、現場から紙で上がってきた情報を一度スプレッドシートへ手入力し、完成したデータをさらに給与システムへ入力する二重作業が発生しています。営業管理部では1日の人員等の動きを把握する配車表、工場部では保有機材や検査時期等をExcelで管理するなど、部署ごとに個別の方法で業務・情報を管理しています。
                </p>
                <p data-r>
                  車検・保険・資格・運転免許証等、更新期限のある情報についても部署ごとに管理しており、Excelファイルを開いて確認しなければ期限が近づいていることに気付きにくく、確認を担う特定の担当者に負担が集中しています。社内には共有フォルダがあるものの、各部署でExcelファイルが作成・保管されているため、「どこに情報があるのか分からない」「変更履歴を追えない」といった課題もあります。また、従業員本人が自身の過去の稼働状況等を確認する手段も限られています。
                </p>
              </section>

              <section aria-labelledby="c-solution">
                <h2 id="c-solution" data-r><span>02</span>どのように解決できるか</h2>
                <p data-r>
                  この段階でいきなりシステムを入れるのは順番が逆で、まず「何をシステム化すべきか」を決めるところから始めます。
                </p>
                <ol className="steps" data-list>
                  <li>
                    <strong>現場の声を聞きながら、業務を可視化する。</strong>
                    工場部・営業管理部・総務部を中心に、各部署で現在どのような業務・情報管理を行っているのか、実際に使っているExcel・紙・既存システムを確認しながら、業務フローと情報の流れを整理します。二重入力や転記、属人化といった非効率がどこに発生しているのかを洗い出します。
                  </li>
                  <li>
                    <strong>「システム化する業務」と「今の運用で対応する業務」を切り分ける。</strong>
                    全部をシステム化する必要はありません。各部署の業務を確認したうえで、どの業務をシステム化するべきか、どの業務は現在の運用を改善することで対応できるのかを整理します。部署ごとに分散している情報のうち、何を共通化・一元化すべきかもここで決めます。
                  </li>
                  <li>
                    <strong>優先順位をつける。</strong>
                    業務負担、効果、実現難易度を踏まえて、システム化の優先順位を整理します。たとえば給与の二重入力の解消、更新期限の一元管理、情報の置き場所の一元化がまず候補になります。
                  </li>
                  <li>
                    <strong>必要な要件を整理する。</strong>
                    優先的にシステム化する業務について、必要な機能やシステム要件を整理します。期限通知、履歴管理、従業員自身による稼働状況の確認など、今後のシステム選定やベンダーへの相談に使えるレベルまで具体化します。
                  </li>
                  <li>
                    <strong>システム選定・導入の土台をつくる。</strong>
                    整理した要件をもとに、具体的なシステム選定・導入に進める状態にします。支援のゴールは「システムを入れること」ではなく、「何をシステム化すべきか、どの順番で進めるかが決まっている状態」にすることです。
                  </li>
                </ol>
                <p data-r>
                  AIの使い方としては、判断そのものではなく、判断の前の下準備を任せる形から始めるのが向いています。たとえば紙からスプレッドシートへの転記と照合の下準備、期限が近づいた情報の洗い出しといった作業をAIに任せ、確認と判断は人がする形にします。
                </p>
              </section>

              <section aria-labelledby="c-vision">
                <h2 id="c-vision" data-r><span>03</span>目指す姿</h2>
                <p data-r>
                  期限の確認が特定の人に集中せず、期限が近づけば自動で気づける会社。誰でも必要な情報にたどり着けて、変更履歴も追える会社。従業員が自分の稼働状況を自分で確認できる会社。システムの更新をきっかけに、会社全体の業務の進め方が整理されている会社——それが、この課題の先にある姿です。
                </p>
              </section>

              <section aria-labelledby="c-readers">
                <h2 id="c-readers" data-r><span>04</span>同じような課題をお持ちの方へ</h2>
                <p data-r>
                  「どの業務から自動化すべきか分からない」という段階からご相談いただけます。現場の声を聞きながら課題を整理し、システム化する業務と今の運用で対応する業務を切り分け、優先順位をつけるところから支援します。
                </p>
              </section>

              <aside className="cta-box" data-r>
                <p>
                  「自社の業務でも同じことができるか」を、現在の業務内容をうかがったうえで無料でご提案します。
                </p>
                <Link className="btn btn-light" href="/#contact">自社でAI化できる業務を相談する</Link>
              </aside>

              <nav className="more" aria-label="関連リンク" data-r>
                <Link className="tlink" href="/case-studies">ほかの導入事例を見る <span aria-hidden="true">→</span></Link>
                <Link className="tlink" href="/#services">AISupportsの提供サービスを見る <span aria-hidden="true">→</span></Link>
              </nav>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
