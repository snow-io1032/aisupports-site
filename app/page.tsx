import Experience from "./experience/Experience";
import DemoVideo from "./experience/DemoVideo";
import data from "./experience/ja.json";
import type { Metadata } from "next";
export const metadata: Metadata = {
  
  title:"札幌の中小企業向け｜SNS発信から問い合わせまで - AISupports",description:"AIエージェントによる投稿案づくり、担当者による確認・公開、週次の振り返り。SNS発信から問い合わせまで、社内で運用を続けられる仕組みを一緒に作ります。",
  alternates: {canonical:"/",languages:{ja:"/",en:"/en","x-default":"/"}}
};
export default function Page(){return <><Experience lang="ja" markup={data.markup} /><DemoVideo />
  <section className="sec" id="weekly-report" aria-labelledby="weekly-report-heading">
    <div className="wrap">
      <h2 className="h2" id="weekly-report-heading">週次レポートの見本</h2>
      <p className="p-lead">架空データ：表示 1,200 回 ／ SNS経由のサイト訪問 36 件 ／ 問い合わせ 2 件（5.6%）</p>
      <p>問い合わせ率は、計測できたSNS経由のサイト訪問を分母にしています。次に試すこと：施工事例の投稿に相談ページへのリンクを添える。</p>
      <h3>小さく始めたい方向け：公式SNS整理パック</h3>
      <p>基本50,000円・お届け14日。運用の設計とひな型をお渡しします。反映は貴社の担当者が行い、ログイン情報はお預かりしません。半自動化の構築や週次レポートの自動集計は別途ご相談ください。初期導入は14日を目安とし、対象媒体や準備状況に応じて調整します。</p>
    </div>
  </section>
  <section className="sec" id="profit-watch" aria-labelledby="profit-watch-heading">
    <div className="wrap">
      <p className="kicker">個別サービス</p>
      <h2 className="h2" id="profit-watch-heading">Profit Watch｜仕入請求の照合</h2>
      <p className="p-lead">請求明細と合意単価を照合し、確認すべき差額の候補を見つけます。</p>
      <a className="btn btn-ink" href="/guide?type=profit-watch#contact">Profit Watchの無料点検を相談する</a>
    </div>
  </section>
</>}
