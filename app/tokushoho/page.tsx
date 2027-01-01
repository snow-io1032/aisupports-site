import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記 | AISupports",
  description:
    "AISupports（mlma）の特定商取引法に基づく表記。販売事業者情報、販売価格、支払方法、役務の提供時期、解約・返金に関する条件を記載しています。",
  alternates: {
    canonical: "/tokushoho",
  },
};

/* ============================================================
   ★ここだけ書き換えてください（3箇所）★
   ============================================================ */
// 電話番号は掲載しない（2026-11-30 ユーザー確定方針。迷惑電話対策）。
// 特商法表記は「請求があった場合は遅滞なく開示する」方式で正式に書く。

// 料金プラン。プランが1つなら1行だけにしてください。必ず税込総額で表記。
const plans = [
  { name: "MEO松プラン", price: "月額 17,800円（税込）" },
  { name: "MEO竹プラン", price: "月額 19,800円（税込）" },
  { name: "MEO梅プラン", price: "月額 99,800円（税込）" },
];
/* ============================================================ */

const rows = [
  { label: "販売事業者名", value: "mlma（エムエルエムエー）／屋号 AISupports" },
  { label: "運営責任者", value: "林 毅（Hayashi Tsuyoshi）" },
  { label: "所在地", value: "〒060-0001 北海道札幌市中央区北1条西5丁目1番4 アーバンネット札幌 リンクタワー" },
  {
    label: "電話番号",
    value:
      "電話番号については、ご請求があった場合は遅滞なく開示いたします。",
  },
  { label: "お問い合わせ", value: "お問い合わせフォーム" },
  { label: "ホームページURL", value: "https://aisupports.cc" },
  {
    label: "販売価格",
    value: "下記「料金」の表に記載のとおり（すべて消費税込みの総額表示）",
  },
  {
    label: "商品代金以外の\n必要料金",
    value:
      "本サービスのご利用に必要なインターネット接続料金、通信料金等はお客様のご負担となります。",
  },
  {
    label: "支払方法",
    value: "クレジットカード決済（決済代行：Stripe, Inc.）",
  },
  {
    label: "支払時期",
    value:
      "初回：お申込み手続きの完了時に即時決済されます。\n2回目以降：契約更新日に自動的に決済されます。",
  },
  {
    label: "役務の提供時期",
    value:
      "決済完了後、直ちにご利用いただけます（アカウント発行後、すぐに全機能をご利用可能です）。",
  },
  {
    label: "契約期間・自動更新",
    value:
      "契約期間は1か月単位です。契約期間満了日までに解約手続きがない場合、同一内容で自動的に1か月更新されます。以後も同様です。",
  },
 {
    label: "解約方法・解約期限",
    value:
      "次回更新日の前日までに、メール（宛先はお問い合わせフォームからご確認ください）にてご連絡ください。件名に「解約希望」とご記入いただければ、営業日2日以内に受付完了のご返信をいたします。期限を過ぎた場合は次回更新分の料金が発生します。",
  },
   {
    label: "解約後の取扱い",
    value:
      "解約手続き後も、支払済みの契約期間の満了日まではサービスをご利用いただけます。契約期間途中で解約された場合の日割りによる返金はございません。",
  },
  {
    label: "返品・返金について",
    value:
      "本サービスは役務（デジタルサービス）の提供であるため、提供開始後のキャンセル・返品・返金はお受けできません。ただし、当方の責によりサービスが正常に提供できなかった場合は、個別に対応いたします。\nなお、通信販売にはクーリングオフ制度の適用はありません。",
  },
  {
    label: "動作環境",
    value:
      "インターネット接続環境、および最新バージョンの Google Chrome / Safari / Microsoft Edge のいずれかのブラウザ。",
  },
  { label: "お申込みの有効期限", value: "特にありません。" },
];

export default function TokushohoPage() {
  return (
    <main className="legal">
      <header className="pg-head">
        <p className="kicker" data-head>LEGAL</p>
        <h1 data-head>特定商取引法に基づく表記</h1>
        <p className="p-lead" data-head>
          特定商取引法第11条（通信販売についての広告）に基づき、以下のとおり表示します。
        </p>
      </header>

      <div className="dlist" data-list>
        {rows.map((row, i) => (
          <div className="r" key={i}>
            <div className="k">{row.label}</div>
            <div className="val">{row.label === "お問い合わせ" ? <Link className="tlink" href="/guide#contact">お問い合わせフォーム</Link> : row.value}</div>
          </div>
        ))}
      </div>

      {/* ── 料金 ── */}
      <h2 className="sub" data-r>料金</h2>

      <div className="dlist" data-list style={{ marginBottom: 0 }}>
        {plans.map((plan, i) => (
          <div className="r" key={i}>
            <div className="k">{plan.name}</div>
            <div className="val strong">{plan.price}</div>
          </div>
        ))}
      </div>

      <p className="small" data-r>
        表示価格はすべて消費税を含む総額です。料金は毎月自動的に課金されます。
      </p>

      {/* ── FDMサービス（月額自動更新型とは別） ── */}
      <h2 className="sub" data-r>FDMサービス</h2>

      <p className="small" data-r>
        FDMサービスは、上記の月額自動更新型サービスとは別の役務です。契約期間・自動更新・解約に関する上記の記載は、FDMサービスには適用されません。
      </p>

      <div className="dlist" data-list style={{ marginBottom: 0 }}>
        <div className="r">
          <div className="k">役務の内容</div>
          <div className="val">
            FDM入口：公式SNSを統一し、投稿の仕組みを作ります。納品物は6点です（アカウント棚卸し表、媒体別統一プロフィール文、投稿の型、AIエージェント運用設計、月次レポートの型、運用ルール1枚）。
          </div>
        </div>
        <div className="r">
          <div className="k">販売価格</div>
          <div className="val strong">基本 50,000円（税込）</div>
        </div>
        <div className="r">
          <div className="k">役務の提供時期</div>
          <div className="val">お届け14日を目安とします。</div>
        </div>
        <div className="r">
          <div className="k">ご利用の条件</div>
          <div className="val">
            事前にアカウントのパスワードが分かっていることが条件です。ログイン情報はお預かりしません。
          </div>
        </div>
        <div className="r">
          <div className="k">契約の形</div>
          <div className="val">
            FDMはサブスクリプションではありません。マーケティングが自立して回り次第、終了します。自動更新や毎月の自動課金はありません。
          </div>
        </div>
      </div>


      {/* ── Japan AI Visibility Snapshot（1回限り） ── */}
      <h2 className="sub" data-r>Japan AI Visibility Snapshot</h2>
      <p className="small" data-r>
        Japan AI Visibility Snapshot は、上記の月額自動更新型サービスとは別の役務です。契約期間・自動更新・解約に関する上記の記載は、本サービスには適用されません。1回限りの診断で、自動更新はありません。
      </p>
      <div className="dlist" data-list style={{ marginBottom: 0 }}>
        <div className="r"><div className="k">Service / 役務の内容</div><div className="val">A written diagnosis of how your product appears in Japanese AI search and Japanese-language sources, with concrete fixes. / 日本語のAI検索と日本語情報源で貴社製品がどう見えるかの書面診断と、具体的な改善点の提示。</div></div>
        <div className="r"><div className="k">Price / 販売価格</div><div className="val strong">USD 299（299米ドル）</div></div>
        <div className="r"><div className="k">Payment / 支払方法・時期</div><div className="val">Credit card via Stripe, charged immediately on order. / クレジットカード決済（Stripe）、申込み時に即時決済。</div></div>
        <div className="r"><div className="k">Delivery / 提供時期</div><div className="val">Delivered by email within 2 business days after payment. / 決済後2営業日以内にメールで納品。</div></div>
        <div className="r"><div className="k">Refunds / 返金</div><div className="val">Full refund before work begins. No refund after delivery. Full refund if we cannot deliver for reasons attributable to us. / 作業開始前は全額返金。納品後は返金なし。当方の責により納品できない場合は全額返金。</div></div>
      </div>


      <h2 className="sub" data-r>Japan Localization QA Skills</h2>
      <p className="small" data-r>1回限りのデジタル商品です。自動更新はありません。One-time digital product. No subscription.</p>
      <div className="dlist" data-list style={{ marginBottom: 0 }}>
        <div className="r"><div className="k">Service / 役務の内容</div><div className="val">Three installable skills for Claude &amp; ChatGPT: Japanese page QA, Japanese business email, and AI visibility prompts. / Claude・ChatGPT用スキル3点（日本語ページQA、日本語ビジネスメール、AI可視性チェック）。</div></div>
        <div className="r"><div className="k">Price / 販売価格</div><div className="val strong">USD 49（49米ドル）</div></div>
        <div className="r"><div className="k">Payment / 支払方法・時期</div><div className="val">Credit card via Stripe, charged immediately on order. / クレジットカード決済（Stripe）、申込み時に即時決済。</div></div>
        <div className="r"><div className="k">Delivery / 提供時期</div><div className="val">Delivered by email after payment. / 決済後にメールで納品。</div></div>
        <div className="r"><div className="k">Refunds / 返金</div><div className="val">Full refund before delivery. No refund after delivery. Full refund if we cannot deliver for reasons attributable to us. / 納品前は全額返金。納品後は返金なし。当方の責により納品できない場合は全額返金。</div></div>
      </div>


      <h2 className="sub" data-r>Creator Income Workbook</h2>
      <p className="small" data-r>1回限りのデジタル商品です。自動更新はありません。One-time digital product. No subscription.</p>
      <div className="dlist" data-list style={{ marginBottom: 0 }}>
        <div className="r"><div className="k">Service / 役務の内容</div><div className="val">Workbook for foreign creators in Japan to reconcile platform income and prepare a tax-accountant handover. / 在日外国人クリエイター向け入金照合・税理士引き継ぎワークブック。</div></div>
        <div className="r"><div className="k">Price / 販売価格</div><div className="val strong">USD 39（39米ドル）</div></div>
        <div className="r"><div className="k">Payment / 支払方法・時期</div><div className="val">Credit card via Stripe, charged immediately on order. / クレジットカード決済（Stripe）、申込み時に即時決済。</div></div>
        <div className="r"><div className="k">Delivery / 提供時期</div><div className="val">Delivered by email after payment. / 決済後にメールで納品。</div></div>
        <div className="r"><div className="k">Refunds / 返金</div><div className="val">Full refund before delivery. No refund after delivery. Full refund if we cannot deliver for reasons attributable to us. / 納品前は全額返金。納品後は返金なし。当方の責により納品できない場合は全額返金。</div></div>
      </div>

      {/* ── 注意事項 ── */}
      <div className="boxed" data-r>
        <h2>ご契約にあたっての確認事項</h2>
        <ul>
          <li>本サービスは月額課金制で、解約手続きがない限り自動的に更新されます。</li>
          <li>解約は次回更新日の前日までに、メールでのご連絡が必要です。</li>
          <li>契約期間途中で解約された場合の日割り返金はございません。</li>
          <li>
            その他の条件は
            <Link href="/terms">利用規約</Link>
            および
            <Link href="/privacy">プライバシーポリシー</Link>
            をご確認ください。
          </li>
        </ul>
      </div>

      <div className="back">
        <Link className="tlink" href="/">← トップページに戻る</Link>
      </div>
    </main>
  );
}

