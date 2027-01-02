"use client";

import Link from "next/link";

import { useEffect, useLayoutEffect, useRef, useState, FormEvent } from "react";
import { homeFaqs } from "./data/faqs";
import { magazineIssues } from "./data/magazineIssues";
import { contactText } from "./experience/selfCheck.mjs";

/* ══════════════════════════════════════════════════════════════
   Counter — 静的HTMLには最終値を出力し、画面外ならスクロールで数え上げる
   ══════════════════════════════════════════════════════════════ */
function Counter({ to }: { to: number }) {
  const elRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = elRef.current; if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = el.getBoundingClientRect();
    if (reduce || (r.top < window.innerHeight && r.bottom > 0)) return;
    el.textContent = "0";
    let raf = 0;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      const t0 = performance.now(); const dur = 1800;
      const tick = (now: number) => {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = `${Math.round((1 - Math.pow(1 - p, 3)) * to)}`;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); el.textContent = `${to}`; };
  }, [to]);
  return <span ref={elRef}>{to}</span>;
}

/* ══════════════════════════════════════════════════════════════
   Contact Form（送信処理は従来どおり Formspree）
   ══════════════════════════════════════════════════════════════ */
// トップページのURL診断の内容を、お問い合わせ内容の文章に直す。
function readUrlDiagnosis(): string {
  try {
    const raw = sessionStorage.getItem("ais:diagnosis");
    if (!raw) return "";
    const d = JSON.parse(raw) as Record<string, unknown>;
    const rows: [string, string][] = [
      ["会社URL", "url"], ["業種（AIの推定）", "industry"], ["提案テーマ", "targetWorkflow"],
      ["想定される課題", "rawProblem"], ["現在の業務フロー（推定）", "currentProcess"], ["解決の方向性", "desiredOutcome"],
    ];
    const lines = rows.flatMap(([label, key]) => {
      const v = d[key];
      return typeof v === "string" && v.trim() ? [`【${label}】\n${v.trim()}`] : [];
    });
    return lines.length ? `URL診断の内容について相談したいです。\n\n${lines.join("\n\n")}` : "";
  } catch {
    return "";
  }
}

// トップページの選択式診断（回答の選択肢だけ。定義済みの値以外は捨てる）。
function readSelfCheck(): string {
  try {
    return contactText(JSON.parse(sessionStorage.getItem("ais:check") ?? "null"));
  } catch {
    return "";
  }
}

type FormStatus = "idle" | "sending" | "success" | "error";

function ContactForm({ profitWatch = false }: { profitWatch?: boolean }) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("送信に失敗しました。時間をおいて再度お試しください。");
  const [agreed, setAgreed] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const noticeRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = messageRef.current;
    // 無料点検（?type=profit-watch）のフォームには診断内容を入れない。
    const isProfitWatch = new URLSearchParams(window.location.search).get("type") === "profit-watch";
    if (profitWatch || isProfitWatch || !el || el.value.trim()) return;
    const urlText = readUrlDiagnosis();
    const checkText = readSelfCheck();
    if (!urlText && !checkText) return;
    const text = [urlText || "選択式診断の結果について相談したいです。", checkText].filter(Boolean).join("\n\n");
    el.value = text;
    el.rows = 14;
    if (noticeRef.current) {
      if (!urlText) noticeRef.current.textContent = "選択式診断の結果を入れました。自由に書き足してください。";
      noticeRef.current.hidden = false;
    }
  }, [profitWatch]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);
    if (!agreed) return;
    setStatus("sending");
    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch("https://formspree.io/f/mqegppnz", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      if (res.ok) {
        setStatus("success");
        try { sessionStorage.removeItem("ais:diagnosis"); sessionStorage.removeItem("ais:check"); } catch { /* ignore */ }
        window.dispatchEvent(new CustomEvent("ais:success", { detail: "ja_contact" }));
        formRef.current?.reset();
        setAgreed(false);
        setSubmitAttempted(false);
      } else {
        let msg = "送信に失敗しました。時間をおいて再度お試しください。";
        try {
          const body = await res.json();
          if (body?.error) msg = body.error;
        } catch { /* ignore */ }
        setErrorMsg(msg);
        setStatus("error");
      }
    } catch {
      setErrorMsg("ネットワークエラーが発生しました。接続を確認して再度お試しください。");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="done" role="status">
        <div className="ic" aria-hidden="true">✓</div>
        <h3>送信しました</h3>
        {profitWatch ? (
          <p>点検できる形かどうかを確認し、データの渡し方を含めて通常1〜2営業日以内にご連絡します。<br />請求明細は、ご案内するまでは送らないでください。預かったデータは点検目的以外に使わず、学習にも使いません。点検終了後30日以内に削除します。</p>
        ) : (
          <p>内容を確認次第、見積もりと実行提案書をお送りします。<br />通常1〜2営業日以内にご連絡いたします。</p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} ref={formRef} noValidate={false}>
      {profitWatch && <input type="hidden" name="type" value="profit-watch" />}
      {profitWatch && <input type="hidden" name="_subject" value="無料点検の相談（Profit Watch）" />}
      <div className="frow">
        <div className="field">
          <label htmlFor="f-company">企業名{profitWatch
            ? <span className="req" style={{ color: "var(--mute)" }}>任意・匿名可</span>
            : <span className="req">必須</span>}</label>
          <input id="f-company" name="company" type="text" placeholder={profitWatch ? "匿名でも構いません" : "株式会社〇〇"} autoComplete="organization" required={!profitWatch} />
        </div>
        <div className="field">
          <label htmlFor="f-name">担当者名{profitWatch
            ? <span className="req" style={{ color: "var(--mute)" }}>任意</span>
            : <span className="req">必須</span>}</label>
          <input id="f-name" name="name" type="text" placeholder="山田 太郎" autoComplete="name" required={!profitWatch} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-email">メールアドレス<span className="req">必須</span></label>
        <input id="f-email" name="email" type="email" placeholder="yamada@company.co.jp" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="f-message">{profitWatch ? "相談内容" : "お問い合わせ内容"}<span className="req">必須</span></label>
        <textarea id="f-message" name="message" rows={5} required ref={messageRef}
          placeholder="現在の課題や自動化したい業務、ご要望などをご記入ください。"
          defaultValue={profitWatch ? "無料点検を相談したいです。\n・業種／店舗数：\n・請求明細の形式（Excel／CSV／紙・PDFなど）：\n・合意単価が分かるもの（単価表／発注書／見積書／単価改定通知など）：" : undefined} />
        <p className="field-note" ref={noticeRef} hidden>URL診断の内容を入れました。AIの推定なので、違うところは自由に直してください。</p>
      </div>
      {!profitWatch && (
      <div className="field">
        <label htmlFor="f-file">ファイル共有URL<span className="req" style={{ color: "var(--mute)" }}>任意 — Google DriveやDropboxのリンク</span></label>
        <input id="f-file" name="fileUrl" type="url" placeholder="https://drive.google.com/..." />
        <p className="field-note">初回はご相談内容だけで大丈夫です。機密資料や個人情報は添付せず、資料の共有方法は必要に応じて個別にご案内します。</p>
      </div>
      )}
      <div className="agree">
        <input type="checkbox" id="privacy-agree" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
        <label htmlFor="privacy-agree">
          <a href="/privacy" target="_blank" rel="noopener noreferrer">プライバシーポリシー</a>を読み、内容に同意します。<span className="req">必須</span>
        </label>
      </div>
      {submitAttempted && !agreed && <p className="agree-err" role="alert">プライバシーポリシーへの同意が必要です</p>}
      {status === "error" && <div className="form-error" role="alert">{errorMsg}</div>}
      <button type="submit" className={`btn btn-ink submit${!agreed ? " off" : ""}`} disabled={status === "sending"}>
        {status === "sending" ? <><span className="spinner" aria-hidden="true" />送信中…</> : profitWatch ? "無料点検の相談を送る" : "相談・見積もり依頼を送る"}
      </button>
      <p className="form-note">{profitWatch
        ? "最初の相談では、請求明細は送らないでください。データの渡し方は、こちらから安全な方法をご案内します。無料点検は仕入先1社分・1ヶ月分までで、見つからなければ費用はかかりません。実際に回収・相殺できた場合の条件は、個別にご相談のうえ、契約書で定めます。預かったデータは点検目的以外に使わず、学習にも使いません。点検終了後30日以内に削除します。"
        : "課題のデータをGoogle Driveで共有いただければ、現状分析と改善提案書を無料でお送りします。"}</p>
    </form>
  );
}

/* ══════════════════════════════════════════════════════════════
   Data
   ══════════════════════════════════════════════════════════════ */
type ResultItem = {
  company: string;
  tag: string;
  impact: string;
  impactLabel: string;
  desc: string;
  tools: string[];
  caseHref?: string;
  caseLabel?: string;
  /** JISSEKI側で実績が公開されたら、その実績ページのURLを入れる（リンクが表示される） */
  jissekiUrl?: string;
};

const results: ResultItem[] = [
  { company: "不動産・建設会社", tag: "不動産・建設", impact: "1名分", impactLabel: "事務コスト削減",
    desc: "問い合わせ対応と概算見積もりを自動化するアプリ（LINE連携）を制作。社長が毎回行っていた見積もり作成を不要にし、事務スタッフ1名分相当の経費削減を実現しました。",
    tools: ["アプリ開発", "LINE API", "Dify"],
    caseHref: "/case-studies/line-estimate-construction", caseLabel: "LINE自動見積もりの導入事例を読む" },
  { company: "建設会社", tag: "建設・不動産販売", impact: "戦略設計", impactLabel: "SNS×3D×電子パンフレット",
    desc: "不動産販売の戦略設計を支援。SNS活用の比較検討から、3D内見ツールの選定・導入支援、電子パンフレットの制作まで、売れる導線を一体で設計しました。",
    tools: ["販売戦略", "SNS活用", "3Dツール選定"] },
  { company: "牛肉の飼育・卸会社", tag: "食品卸・畜産", impact: "一元管理", impactLabel: "受発注・請求システム",
    desc: "電話・メール・LINEに散らばっていた注文と請求を一元管理するWebシステムを設計・開発。注文の取り込みから請求処理までを一つの流れにし、転記と確認の手間をなくす仕組みを段階導入しています。",
    tools: ["受発注システム", "Webアプリ開発", "業務設計"] },
  { company: "システム会社", tag: "SNS・発信支援", impact: "1,000人超", impactLabel: "SNSフォロワー獲得（0から）",
    desc: "複数SNSを統合して発信する仕組みづくりと、SNS運用代行を担当。アカウントを0から立ち上げてフォロワー1,000人超を獲得し、問い合わせ・注文につながる運用を構築しました。支援先では3,000人から4,400人への成長も支援しています。",
    tools: ["SNS統合", "運用代行", "発信設計"] },
  { company: "工場", tag: "製造業", impact: "可視化", impactLabel: "人時生産性の管理",
    desc: "人時生産性（1人1時間あたりの生産量）を日々把握できる管理システムを構築。現場の作業実績を数字で見える化し、どこを改善すれば効くかを判断できる状態にしました。",
    tools: ["生産性管理", "データ可視化", "業務システム"] },
];

const services = [
  { en: "AI Agents & Automation", ja: "AIエージェント・業務自動化",
    desc: "問い合わせ対応から見積もり、定型業務まで。御社の業務フロー・ルール・判断基準をAIに覚えさせ、人がやらなくていい仕事を自動で回す仕組みを構築します。いまお使いのLINE・Gmail・Excel・CRMはそのまま変えずに、APIでつないで動かします。",
    points: [
      "問い合わせ対応・自動見積もり生成（LINE・Webフォーム）",
      "欠品検知・自動発注・担当者への自動通知",
      "シフト自動生成、定期レポートの自動集計・配信",
      "GA4・売上データの可視化とAI分析レポート",
      "既存ツール間のシステム連携（LINE / Gmail / CRM / ERP / Slack）",
    ],
    note: "向いている企業：見積もりや問い合わせ対応に毎日まとまった時間を取られている／Excelや紙の定型作業を減らしたい／今のツールのまま改善したい。シンプルな自動化なら1〜2週間が目安です。" },
  { en: "AI Search & EC", ja: "AI検索・集客サイト構築",
    desc: "AIに聞いて買う時代に、見つけてもらえる店になる。商品や店を探すとき、生成AI（ChatGPTなど）に聞く人が増えています。店舗のSNS発信（X・Instagram）をもとに、商品の特徴・品質・店の取り組みを日英両言語のページに再構成し、AI検索に見つけてもらうための土台と、実際に買えるショッピングサイトを構築します。",
    points: [
      "取り込み：お店のX・Instagramの過去投稿から、商品の特徴・品質・こだわりを取り込みます（店舗さまの許諾のうえで使用します）",
      "参照ページ作成：AIが読み取れる文章構造で、日英両言語のページを作成します",
      "ショッピングサイト構築：ページからそのまま購入できるECサイトへつなぎます",
      "送客の計測：ページからショッピングサイトへのアクセスはすべて計測し、流入元と件数を記録します",
      "月次レポート：AI検索からの流入数・送客数・売上への貢献を、毎月数字で報告します",
    ],
    note: "料金は、初期構築費＋月額保守費に、ショッピングサイトへの送客数に応じた成果課金を組み合わせた形が基本です。「計測できないものには課金しない」が原則です。※生成AIの回答に引用されるかは検索側の判断によるため、引用そのものを保証するサービスではありません。引用されやすい情報の土台を整えるサービスです。" },
];

const agentFeatures = [
  { title: "自動見積もり生成", text: "LINE・Webフォームからの問い合わせをAIが解析し、自動で見積もり書を生成・送付。人手ゼロで対応完結。" },
  { title: "欠品処理・タイマー自動化", text: "在庫欠品の検知からタイマー起動による自動発注・担当者通知まで、定型処理をフル自動化。" },
  { title: "自動シフト管理", text: "スタッフの希望・スキル・法令制約を学習したAIが最適シフトを自動生成。管理工数を大幅削減。" },
  { title: "医療現場の売上予測・価格提案", text: "診療データ・来院履歴から売上を予測し、現場に適した価格サジェスチョンをリアルタイムで提供。" },
  { title: "定期レポート自動通知", text: "KPIダッシュボードを自動集計し、経営陣・現場スタッフへのレポートをSlack・メールで自動配信。" },
  { title: "制作・コンテンツ生成の半自動化", text: "定型フォーマットの制作物（不動産ポータル向け立地環境訴求コンテンツ等）を対象に、既存の制作物とルールからAI生成の再現性を検証し、文章作成や構成案の工程を半自動化します。まずは小さな検証から始め、使える範囲を見極めてから実装に進みます。" },
];

const tools = [
  "Dify", "LINE Messaging API", "Make (Integromat)", "Google Workspace",
  "Looker Studio", "GA4", "Python", "VBA / Excel",
  "Next.js / React", "Notion API", "Slack API", "QRコード連携",
  "n8n", "Zapier", "OpenAI API", "Claude API",
];

const steps = [
  { no: "01", title: "Hearing", text: "現場の業務フローと課題をヒアリング。ムダな工程と自動化できる領域を特定します。" },
  { no: "02", title: "Design", text: "最適なツール選定と実装設計。既存システムとの接続方法まで具体化します。" },
  { no: "03", title: "Build", text: "スピーディに実装し、実際の業務フローに組み込みます。小さく始めて確実に動かします。" },
  { no: "04", title: "Improve", text: "運用データを見ながら継続改善・拡張。「使われる仕組み」へと育てます。" },
];

const stats = [
  { to: 160, suffix: "h+/月", label: "業務時間削減実績" },
  { to: 15, suffix: "社+", label: "DX支援実績" },
  { to: 8, suffix: "業種+", label: "対応業種数" },
  { to: 5, suffix: "施策", label: "単一企業内最大導入数" },
];

/* ══════════════════════════════════════════════════════════════
   Page
   ══════════════════════════════════════════════════════════════ */
export default function HomePage({ initialProfitWatch = false }: { initialProfitWatch?: boolean }) {
  const latest = magazineIssues[0];
  const [profitWatch, setProfitWatch] = useState(initialProfitWatch);
  useLayoutEffect(() => {
    if (new URLSearchParams(window.location.search).get("type") === "profit-watch") {
      setProfitWatch(true);
    }
  }, []);
  return (
    <main id="top">
      <h1 style={{padding:"60px 6% 16px",textAlign:"center",fontSize:"clamp(28px,4vw,52px)"}}>AI導入の実績と進め方</h1>
      <section className="inds" aria-label="対応業種">
        <div className="wrap">
          <p data-r>金融から小売・製造まで、現場の業務に導入しています</p>
          <ul data-r><li>金融</li><li>建設</li><li>小売</li><li>製造</li><li>農業・食品</li><li>フィットネス</li></ul>
        </div>
      </section>

      {/* ── Why ── */}
      <section className="sec" aria-labelledby="why-h">
        <div className="wrap">
          <p className="kicker" data-r>Why AISupports</p>
          <h2 className="h2" id="why-h" data-lines><span className="ln">ツールは変えずに、</span><span className="ln">仕組みを変える。</span></h2>
          <div className="vgrid">
            <div className="v" data-r><span className="n">01</span><h3>業務フローの棚卸しから</h3><p>どこにムダがあり、どこを任せられるか。現場のヒアリングから自動化する範囲を決めます。</p></div>
            <div className="v" data-r><span className="n">02</span><h3>いまのツールのままつなぐ</h3><p>LINE、Gmail、Excel、CRM、ERP、SlackをAPIで連携。新しいシステムに乗り換える必要はありません。</p></div>
            <div className="v" data-r><span className="n">03</span><h3>小さく作って、すぐ使う</h3><p>シンプルな自動化なら1〜2週間が目安。実際の業務に組み込みながら育てます。</p></div>
            <div className="v" data-r><span className="n">04</span><h3>定着まで伴走</h3><p>運用データを見ながら改善・拡張。北海道全域は現地で、道外はオンラインで支えます。</p></div>
          </div>
        </div>
      </section>

      {/* ── Demo ── */}
      <section className="sec demo" aria-labelledby="demo-h">
        <div className="wrap demo-grid">
          <div>
            <p className="kicker" data-r>How it works</p>
            <h2 className="h2" id="demo-h" data-lines style={{ fontSize: "clamp(26px,2.9vw,38px)" }}>
              <span className="ln">問い合わせから見積もりまで、</span><span className="ln">エージェントが進める。</span>
            </h2>
            <p className="p-lead" data-r>建設会社さま向けに構築した、LINEの問い合わせに概算見積もりを自動で返すエージェントの流れです。</p>
            <ol className="flow">
              <li data-r><span>01</span><div><b>受信</b><p>LINEで届いた問い合わせを受け取る</p></div></li>
              <li data-r><span>02</span><div><b>解析</b><p>工事内容・数量・場所を読み取る</p></div></li>
              <li data-r><span>03</span><div><b>作成</b><p>単価表をもとに概算見積もりを作成</p></div></li>
              <li data-r><span>04</span><div><b>返信</b><p>お客さまに返信し、担当者にも通知</p></div></li>
            </ol>
          </div>
          <div>
            <div className="chat" data-list role="img" aria-label="LINEでの見積もり自動返信の動作イメージ">
              <div className="hd" aria-hidden="true"><span>〇〇工務店 公式LINE</span><span>動作イメージ</span></div>
              <div className="msg u" aria-hidden="true">外壁の塗り替えを考えています。2階建てで、外壁はだいたい120㎡です。札幌市内です。</div>
              <div className="msg sys" aria-hidden="true">agent › 外壁塗装 / 120㎡ / 札幌市</div>
              <div className="msg a" aria-hidden="true">お問い合わせありがとうございます。いただいた内容から概算をお出ししました。</div>
              <div className="quote" aria-hidden="true"><h4>概算見積もり（外壁塗装）</h4><div><span>足場設置</span><span>¥◯◯◯,◯◯◯</span></div><div><span>塗装 120㎡</span><span>¥◯◯◯,◯◯◯</span></div><div className="tot"><span>概算合計</span><span>¥◯,◯◯◯,◯◯◯</span></div></div>
              <div className="msg sys" aria-hidden="true">agent › 担当者へ通知しました</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── AI Agent ── */}
      <section className="sec" id="ai-agent" aria-labelledby="ag-h">
        <div className="wrap">
          <p className="kicker" data-r>AI Agents</p>
          <h2 className="h2" id="ag-h" data-lines><span className="ln">企業の課題をAIに覚えさせ、</span><span className="ln">業務を自動化する。</span></h2>
          <p className="p-lead" data-r>単なるツール導入ではなく、企業固有の業務フロー・ルール・判断基準をAIに学習させることで、自律的に動くエージェントを構築します。</p>
          <div className="capgrid">
            {agentFeatures.map((f, i) => (
              <div className="cap" data-r key={f.title}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <div className="svc-list" data-r style={{ marginTop: 56 }}>
            <div className="svc">
              <span className="n">New</span>
              <h3>AI Team Setup &amp; Operations<small>AIチーム導入・運用支援</small></h3>
              <div>
                <p>参謀・リサーチャー・コンテンツ担当といった役割を持つAIエージェントを、クラウド上で24時間常時稼働させる導入パッケージです。実行基盤には、役割テンプレートを備えたAIエージェント基盤（MyClaw 3.0など）を活用します。どの役割に、どの業務を、どこまで任せるか。初期設定から運用まで、業務に合わせて設計し、現場で回る状態まで支援します。</p>
                <ul className="svc-points">
                  <li>役割の選定：業務に合わせて、任せる役割と担当範囲を設計します</li>
                  <li>アカウント・連携の初期設定：普段お使いのチャットやメールから指示できる状態にします</li>
                  <li>指示テンプレートの整備：頼み方の型を整え、誰が頼んでも同じ品質で回る形にします</li>
                  <li>最初の自動化3本のセットアップ：効果の出やすい業務から、小さく確実に動かします</li>
                  <li>運用支援：出力の確認フローの設計と、現場への定着支援を行います</li>
                </ul>
                <p className="svc-note">対応例：競合・市場調査の定期レポート、記事・SNS投稿文の下書き量産、議事録・報告書の要約と整形、業界ニュースや補助金情報の巡回。削減の軸（調査・下書き・定型業務の時間削減）と、売上の軸（コンテンツ量産・見込み客調査）の両面で設計します。料金は3層です。導入費50,000円〜（税別・初回のみ。役割の選定、初期設定、指示テンプレートの整備、自動化3本のセットアップまで）／月額運用費33,000円（税別・最低利用期間6か月。定期レポート、記事・SNSの下書き量産、情報巡回、削減時間と処理件数をまとめた月次レポートを含みます）／送客・成約など成果に連動する手数料は、個別に設定します。外部ツールの利用料はお客様名義の実費で、当方は在庫を持たず仕組みの運用に徹します。まずは1つの役割・小さな業務範囲から始め、成果を確認してから広げる進め方です。</p>
                <p style={{ marginTop: 14 }}><a className="tlink" href="#contact">AIチーム導入を相談する <span aria-hidden="true">→</span></a></p>
              </div>
            </div>
          </div>
          <div data-r style={{ marginTop: 36 }}><a className="tlink" href="#contact">AIエージェント導入を相談する <span aria-hidden="true">→</span></a></div>
        </div>
      </section>

      {/* ── Results ── */}
      <section className="sec" id="results" aria-labelledby="r-h">
        <div className="wrap">
          <p className="kicker" data-r>Results</p>
          <h2 className="h2" id="r-h" data-lines><span className="ln">現場で、動いています。</span></h2>
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" data-r key={s.label}>
                <b><Counter to={s.to} /><small>{s.suffix}</small></b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="cgrid">
            {results.map((r) => (
              <article className="case" data-r key={r.company}>
                <span className="ind">{r.tag}</span>
                <h3>{r.company}</h3>
                <p>{r.desc}</p>
                <div className="tags">{r.tools.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="res"><b>{r.impact}</b><span>{r.impactLabel}</span></div>
                {r.caseHref && <Link className="tlink" href={r.caseHref}>{r.caseLabel} <span aria-hidden="true">→</span></Link>}
                {r.jissekiUrl && (
                  <a className="tlink" href={r.jissekiUrl} target="_blank" rel="noopener noreferrer">
                    企業確認済みの実績を見る <span aria-hidden="true">→</span>
                  </a>
                )}
              </article>
            ))}
          </div>
          <div data-r style={{ marginTop: 36, display: "flex", flexWrap: "wrap", gap: "16px 32px" }}>
            <Link className="tlink" href="/case-studies">導入事例をすべて見る <span aria-hidden="true">→</span></Link>
            <Link className="tlink" href="/sme-ai-cases">国内外の中小企業AI事例17件を見る <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ── Magazine ── */}
      <section className="sec" aria-labelledby="mg-h" style={{ paddingTop: 0 }}>
        <div className="wrap mag">
          <div>
            <p className="kicker" data-r>AI Practice Magazine</p>
            <h2 className="h2" id="mg-h" data-lines><span className="ln">AIニュースを、</span><span className="ln">仕事の判断に。</span></h2>
            <p className="p-lead" data-r>出典と数字を確かめ、架空データで試す。AI実践マガジンをお届けします。</p>
            <div data-r style={{ marginTop: 20 }}><Link className="tlink" href="/magazine">マガジン一覧を見る <span aria-hidden="true">→</span></Link></div>
          </div>
          <Link className="issue" data-r href={`/magazine/${latest.date}`}>
            <span className="d">最新号 — {latest.date.replaceAll("-", ".")}</span>
            <h3>{latest.title}</h3>
            <span className="tlink">読む <span aria-hidden="true">→</span></span>
          </Link>
        </div>
      </section>

      {/* ── Field scenes & samples (moved from top) ── */}
      <section className="sec" id="field" aria-labelledby="field-h" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker" data-r>Field</p>
          <h2 className="h2" id="field-h" data-lines><span className="ln">現場に入って、</span><span className="ln">仕組みまで作る。</span></h2>
          <p className="p-lead" data-r>無料点検で見えた課題を起点に、業務フローを現場に合わせて構築します。</p>
          <div className="vgrid">
            <div className="v" data-r><span className="n">01</span><h3>オフィス</h3><p>現場に入って、仕組みまで作る。無料点検で見えた課題を起点に、業務フローを現場に合わせて構築します。</p></div>
            <div className="v" data-r><span className="n">02</span><h3>売場</h3><p>集計を任せて、売場に立つ。AIが昨日の売上と粗利の変化を整理。店長は、今日の売場づくりに集中できます。</p></div>
            <div className="v" data-r><span className="n">03</span><h3>建設現場</h3><p>現場にいても、見積もりは進む。AIが依頼内容を読み取り、概算を下書き。担当者は現場で確認し、お客様に返答できます。</p></div>
            <div className="v" data-r><span className="n">04</span><h3>会議</h3><p>記録はAIに。対話は、人に。会議の内容から、決定事項と次の担当をAIが整理。顔を上げて、仲間のアイデアに耳を傾けられます。</p></div>
            <div className="v" data-r><span className="n">05</span><h3>製造</h3><p>検査記録から、不良の傾向を。AIが工程別に不良の種類と件数を集計。品質担当者は、増加した工程から原因を調べられます。</p></div>
            <div className="v" data-r><span className="n">06</span><h3>宿泊</h3><p>言葉の壁を越えて、お迎えを。AIが海外からの問い合わせを翻訳し、返信を下書き。スタッフは送迎時刻や予約内容を確認して送信できます。</p></div>
            <div className="v" data-r><span className="n">07</span><h3>物流</h3><p>出荷の前に、差異を見つける。AIが注文書と出荷リストを照合。品番や数量が合わない行から、優先して確認できます。</p></div>
            <div className="v" data-r><span className="n">08</span><h3>農業</h3><p>畑で話すだけで、作業日誌に。AIが音声メモを畑ごとに整理し、作業日誌を作成。帰ってからの転記を減らし、翌日の準備に移れます。</p></div>
          </div>
          <h3 data-r style={{ marginTop: 56 }}>業種別の体験デモ（SAMPLE DATA）</h3>
          <div className="capgrid">
            <div className="cap" data-r><span className="n">建設</span><h3>外壁塗装の概算見積もり</h3><p>LINEで「120㎡だといくら？」と受信。仮の単価は1㎡あたり3,000円。概算 36万円（税別）。返信案「120㎡なら概算で36万円です。現地確認後に正式なお見積もりをお送りします。」</p></div>
            <div className="cap" data-r><span className="n">小売</span><h3>売上と粗利を見比べる</h3><p>売上は青果120万円、精肉85万円、惣菜45万円。粗利は順に24万、17万、18万円。惣菜の粗利率は40%。青果・精肉は各20%。売上が最も小さい惣菜が、粗利額では精肉を1万円上回ります。</p></div>
            <div className="cap" data-r><span className="n">製造</span><h3>不良の多い工程を探す</h3><p>検査記録では切削500件中5件、研磨400件中16件、組立300件中6件が不良。優先確認は研磨工程。不良率は研磨4%、組立2%、切削1%。まず研磨の記録を設備別に確認しましょう。</p></div>
            <div className="cap" data-r><span className="n">宿泊</span><h3>海外のお客様に返信する</h3><p>「Is there a shuttle from the station?」駅発の送迎は15時と17時の予約制。英語の返信案：Our shuttle leaves the station at 3 pm and 5 pm. Which time would you like to reserve?</p></div>
            <div className="cap" data-r><span className="n">物流</span><h3>出荷前に数量を照合</h3><p>注文数と準備数は、商品Aが12点と12点、Bが24点と20点、Cが16点と16点。商品Bが4点不足。商品A・Cは一致。商品Bを4点追加してから、梱包前に再確認してください。</p></div>
            <div className="cap" data-r><span className="n">農業</span><h3>音声メモを日誌にする</h3><p>「北の畑で朝7時から9時までじゃがいもを18箱収穫。明日は東の畑の草取り」収穫 18箱 ／ 作業 2時間。今日　北の畑・じゃがいも収穫、明日　東の畑・除草。</p></div>
          </div>
          <nav aria-label="AI導入ガイド" data-r style={{ marginTop: 40, display: "flex", flexWrap: "wrap", gap: "12px 28px" }}>
            <Link className="tlink" href="/guide?type=profit-watch#contact">無料点検</Link>
            <Link className="tlink" href="/ai-cost">費用</Link>
            <Link className="tlink" href="/ai-agent">AIエージェント</Link>
            <Link className="tlink" href="/retail-ai">小売・スーパー</Link>
            <Link className="tlink" href="/manufacturing-ai">製造業</Link>
            <Link className="tlink" href="/ai-faq">よくある質問</Link>
          </nav>
          <div data-r style={{ marginTop: 28 }}><Link className="tlink" href="/ai-consulting">無料点検のあとは、月額支援で業務フローごと構築します　導入手順・費用 <span aria-hidden="true">→</span></Link></div>
          <div data-r style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: "12px 28px" }}>
            <a className="tlink" href="#contact">無料で相談する <span aria-hidden="true">→</span></a>
            <Link className="tlink" href="/guide?type=profit-watch#contact">無料点検から始める <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="sec" id="services" aria-labelledby="s-h" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker" data-r>Services</p>
          <h2 className="h2" id="s-h" data-lines><span className="ln">2つのことに、</span><span className="ln">絞ってやります。</span></h2>
          <p className="p-lead" data-r>業務を自動で回す仕組みと、AI検索から売れる仕組み。AISupportsの提供サービスは、この2つです。</p>
          <div className="svc-list">
            {services.map((s, i) => (
              <div className="svc" data-r key={s.en}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.en}<small>{s.ja}</small></h3>
                <div>
                  <p>{s.desc}</p>
                  <ul className="svc-points">
                    {s.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <p className="svc-note">{s.note}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="svc" data-r style={{ marginTop: 8 }}>
            <span className="n">＋</span>
            <h3>FDM<small>マーケティング部門のAIエージェント化</small></h3>
            <div>
              <p>会社のマーケティング部門に入り込み、広告・LP・SNS・CRM・レポートの定型業務をAIエージェント化して、社内の人が回せる仕組みにして渡します。その会社が使うAIを駆使して作ります。札幌企業向け。</p>
              <p className="svc-note">1業務の仕組み構築50,000円から、月額支援49,800円から（税別）。成果報酬なし、作業範囲と数字で振り返ります。</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 20 }}>
                <a className="btn btn-ink" href="/fdm">FDMを詳しく見る</a>
              </div>
            </div>
          </div>
          <div className="svc" data-r style={{ marginTop: 8 }}>
            <span className="n">＋</span>
            <h3>現場つなぎ<small>工務店向け・開発中</small></h3>
            <div>
              <p>施工事例の発信から、問い合わせ・現地調査、見積・請求・入金管理までを、スマートフォンでつなぐ工務店向けのサービスです。</p>
              <p className="svc-note">現在開発中。デモ公開・モニター募集中です。</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 20 }}>
                <a className="btn btn-ink" href="https://genba.aisupports.cc/" target="_blank" rel="noopener noreferrer">現場つなぎのデモを見る ↗</a>
              </div>
            </div>
          </div>
          <div className="svc" data-r style={{ marginTop: 8 }}>
            <span className="n">＋</span>
            <h3>Dubai Bank Account<small>ドバイ銀行口座開設サポート</small></h3>
            <div>
              <p>AISupports／MDS Group 正規代理店として、ドバイ銀行口座開設に関する無料面談の予約受付・取り次ぎを行っています。海外口座にご関心のある経営者の方は、まず無料のオンライン相談で条件や進め方をご確認ください。</p>
              <p className="svc-note">当社は銀行・金融機関ではなく、預金の受入れ、投資助言・勧誘、税務・法律に関するご相談は行いません。</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 20 }}>
                <a className="btn btn-ink" href="https://timerex.net/s/ichikawa_9fa0_0088/e4b8d7d7/?referrer_id=100000562" target="_blank" rel="noopener noreferrer">無料のオンライン相談を予約する</a>
                <a className="btn btn-line" href="https://dubai.aisupports.cc" target="_blank" rel="noopener noreferrer">詳しく見る ↗</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="sec process" id="process" aria-labelledby="p-h">
        <div className="wrap">
          <p className="kicker" data-r>Process</p>
          <h2 className="h2" id="p-h" data-lines><span className="ln">小さく作って、</span><span className="ln">現場で育てる。</span></h2>
          <div className="pgrid">
            {steps.map((s) => (
              <div className="ps" data-r key={s.no}><span className="n">{s.no}</span><h3>{s.title}</h3><p>{s.text}</p></div>
            ))}
          </div>
          <h3 className="sr-only">活用するツール・技術</h3>
          <ul className="stack" data-r aria-label="活用するツール・技術">{tools.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      {/* ── 営業ファネル（札幌企業向けの進め方） ── */}
      <section className="sec" id="flow" aria-labelledby="flow-h" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker" data-r>How to start</p>
          <h2 className="h2" id="flow-h" data-lines><span className="ln">始め方は、</span><span className="ln">3ステップです。</span></h2>
          <p className="p-lead" data-r>札幌の企業向けに、AI化の進め方を明記します。いきなり大きな契約はしません。まず1つの業務で、効果を確かめてください。</p>
          <div className="pgrid">
            <div className="ps" data-r>
              <span className="n">01</span>
              <h3>まず1つ、無料で自動化</h3>
              <p>業務を一つ選んで、無料で自動化します。条件は1つだけ。解決実績を、会社名を出さずに事例として掲載させてください。小さく始めて、効果を数字で確かめてから、次を決められます。</p>
              <p style={{ marginTop: 12 }}><a className="tlink" href="https://remote.aisupports.cc" target="_blank" rel="noopener noreferrer">人手不足の課題は「リモきた」で掲載できます <span aria-hidden="true">→</span></a></p>
            </div>
            <div className="ps" data-r>
              <span className="n">02</span>
              <h3>月単位の契約で、本格導入へ</h3>
              <p>ゴールを決めて、月単位で伴走します。人手不足の企業には、業務委託という形も可能です。目指すのは、企業が自力でAI活用を続けられる形です。競争力を獲得してもらい、AI化の「次の」会社のデザインを一緒に考えます。</p>
            </div>
            <div className="ps" data-r>
              <span className="n">03</span>
              <h3>解決策の横展開</h3>
              <p>解決したソリューションの、同業他社への横展開やグローバル化も支援します。自社の課題解決が、ニッチなマーケットでも利益になる。「課題を利益に」が合言葉です。</p>
            </div>
          </div>
          <div data-r style={{ marginTop: 36 }}><a className="tlink" href="#contact">ステップ1の無料自動化を相談する <span aria-hidden="true">→</span></a></div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="sec" id="faq" aria-labelledby="f-h">
        <div className="wrap faq-grid">
          <div>
            <p className="kicker" data-r>FAQ</p>
            <h2 className="h2" id="f-h" data-lines><span className="ln">よくあるご質問</span></h2>
          </div>
          <div className="qa" data-r>
            {homeFaqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="sec contact" id="contact" aria-labelledby="c-h">
        <div className="wrap">
          <p className="kicker" data-r>Contact</p>
          {profitWatch ? (
            <>
              <h2 className="h2" id="c-h" data-lines><span className="ln">無料点検の相談</span></h2>
              <p className="p-lead" data-r>無料点検は仕入先1社分・1ヶ月分まで。見つからなければ費用はかかりません。実際に回収・相殺できた場合の条件は、個別にご相談のうえ、契約書で定めます。必要なファイルは、請求明細と合意単価が分かるものの2つです。会社名・仕入先名は匿名化でき、個人名・電話番号・口座情報は不要です。※無料点検は仕入先1社分・1ヶ月分が対象です。3ヶ月分の照合をご希望の場合は、有料プランをご案内します。最初の相談では、請求明細は送らないでください。点検できる形かどうかを先に確認し、データの渡し方はこちらから安全な方法をご案内します。預かったデータは点検目的以外に使わず、学習にも使いません。点検終了後30日以内に削除します。</p>
              <ul className="cpts" data-r>
                <li>仕入先1社分・1ヶ月分まで無料</li><li>見つからなければ費用なし</li><li>必要なファイルは請求明細と合意単価の2つ</li><li>会社名・仕入先名は匿名化可</li><li>個人名・電話番号・口座情報は不要</li><li>点検目的以外・学習には使わない</li><li>点検終了後30日以内に削除</li>
              </ul>
            </>
          ) : (
            <>
              <h2 className="h2" id="c-h" data-lines><span className="ln">まずは、</span><span className="ln">現場の話を聞かせてください。</span></h2>
              <p className="p-lead" data-r>「どこから手をつければいいか分からない」という段階から相談できます。課題のExcelやデータを送っていただければ、現状分析と具体的な実行提案書を無料でお送りします。</p>
              <ul className="cpts" data-r>
                <li>無料ヒアリング・提案書対応</li><li>北海道全域対応可能</li><li>ファイル送付で即見積もり</li><li>実績ベースの具体的提案</li>
              </ul>
            </>
          )}
          <div className="cbox" data-r>
            <ContactForm profitWatch={profitWatch} />
          </div>
        </div>
      </section>
    </main>
  );
}
