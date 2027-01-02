// 選択式「AI活用・見極め診断」の判定と文章。画面には依存しない（単体テスト対象）。
// 回答はブラウザ内だけで扱う。特定のAIモデルのバージョン名は書かない。

export const QUESTIONS = [
  { key: "issue", title: "いま一番詰まっている業務は？", label: "詰まっている業務", options: [
    ["sns", "SNS・Webからの発信や集客が続かない"],
    ["ops", "問い合わせ対応・事務・データ照合などの定型業務"],
    ["field", "見積・現場連絡・案件管理など現場まわりの属人化"],
    ["finance", "売上・粗利・数字の把握や分析が遅い"],
    ["unknown", "まだ漠然としており、どこから触るべきか分からない"]] },
  { key: "data", title: "対象業務のデータや手順はどうなっていますか？", label: "データや手順", options: [
    ["unstructured", "紙・頭の中・バラバラで、まだ整理されていない"],
    ["semi_structured", "Excelやチャットにある程度まとまっている"],
    ["saas", "クラウド会計・CRMなど既存ツールに入っている"],
    ["public_web", "公開情報やWeb・SNS中心で扱える"]] },
  { key: "team", title: "社内のIT・運用体制に近いものは？", label: "社内の体制", options: [
    ["no_staff", "専任がいない（現場兼任で、運用まで任せたい）"],
    ["coordinator", "担当者はいるが、AIの選定や設計ができる人がいない"],
    ["inhouse_dev", "社内開発者・情シスがいる（設計や評価の土台だけ欲しい）"],
    ["need_dev", "手を動かす人手が足りず、開発者を探している"]] },
  { key: "risk", title: "一番避けたい失敗は？", label: "避けたい失敗", options: [
    ["unused", "費用をかけて現場で使われないこと"],
    ["incident", "誤出力・情報漏えい・勝手な送信などの事故"],
    ["fragile", "モデル更新や仕様変更で数か月後に動かなくなること"],
    ["approval", "「本当に必要？」と社内で止められること"]] },
  { key: "industry", title: "業種に近いものは？（任意）", label: "業種", options: [
    ["office", "オフィス"], ["retail", "小売"], ["construction", "建設"], ["team", "チーム"],
    ["manufacturing", "製造"], ["hospitality", "宿泊"], ["logistics", "物流"], ["agriculture", "農業"],
    ["skip", "選ばずに結果を見る"]] },
];

const allowed = (key, value) => QUESTIONS.find((q) => q.key === key).options.some(([id]) => id === value);

// 定義済みの値だけを通す。必須4問のどれかが不正なら全体を捨てる。業種だけは「選ばない」に倒す。
export function validAnswers(input) {
  if (!input || typeof input !== "object") return null;
  const out = {};
  for (const key of ["issue", "data", "team", "risk"]) {
    if (!allowed(key, input[key])) return null;
    out[key] = input[key];
  }
  out.industry = allowed("industry", input.industry) ? input.industry : "skip";
  return out;
}

// 共有リンクは # 以降に入れる（ブラウザはサーバーへ送らない）。
export function toHash(answers) {
  return "#" + new URLSearchParams(QUESTIONS.map((q) => ["diag_" + q.key, answers[q.key]])).toString();
}
export function fromHash(hash) {
  const params = new URLSearchParams(String(hash || "").replace(/^#/, ""));
  return validAnswers(Object.fromEntries(QUESTIONS.map((q) => [q.key, params.get("diag_" + q.key)])));
}

// 上から順に評価し、最初に一致したものを返す。
export function decide({ issue, data, team }) {
  if (team === "need_dev") return "matching";
  // SNSは、アカウントや手順がバラバラな状態を直すこと自体が「公式SNSの統一」なので除く。
  if (data === "unstructured" && issue !== "sns") return "prep_first";
  if (issue === "sns") return "sns_standard";
  if (team === "inhouse_dev") return "inhouse_enablement";
  return "single_agent";
}

const TYPES = {
  prep_first: {
    title: "まず土台整理（AIエージェント導入はまだ早い段階）",
    conclusion: "今は独自のAIエージェントを作らず、対象業務の手順整理と、既存SaaSの標準機能の確認から始めるのが安全です。",
    why: "手順やデータが散らばったままAIを入れると、誤出力が増えて現場が使わなくなりやすいためです。",
    points: [
      ["AIを入れない方がよい条件", "入力ルールが決まっていない業務、失敗したときに取り返しがつかない承認業務。"],
      ["おすすめの進め方", "まず1業務だけ「誰が・何を入力し・何が出たら完了か」を1枚にまとめます。定型処理は、既存ツールや通常のスクリプトを優先します。"]],
    questions: [
      "対象の1業務について「誰が・何を入力し・何が出たら完了か」を1枚に書けるか？",
      "いま契約しているツールの標準機能で、同じことができないか？",
      "失敗したときに取り返しがつかない承認や送信が、その業務に含まれていないか？"],
    entry: "入口は、1業務の手順を1枚にまとめることから。AIの導入はその後で十分です。",
    primary: ["copyChecks", "社内確認チェック3項目をコピー"],
    secondary: ["url", "公開サイトから改善余地がある業務候補を見てみる"],
  },
  sns_standard: {
    title: "発信・集客の型化から開始",
    conclusion: "AIに丸投げせず、「AIで投稿案を作る → 人が確認して公開 → 週次で振り返る」の型を最初に統一するのが近道です。",
    why: "アカウント名やトーンが揃っていないまま生成を自動化すると、発信が散らばり、問い合わせにつながりにくいためです。",
    points: [
      ["構成の考え方", "投稿案の生成は汎用・軽量モデルを使い分け、公開前の確認は必ず人が持ちます。"],
      ["おすすめの進め方", "アカウントの棚卸し、統一プロフィール、投稿の型、AI運用設計の4点を先に揃えます。"]],
    questions: [
      "公開前の投稿を、誰が・いつまでに確認するか決まっているか？",
      "会社名義のアカウントと管理者権限を、すべて把握できているか？",
      "成果を何で見るか（問い合わせ数など）を1つに決められるか？"],
    entry: "入口は公式SNSの統一（基本50,000円・お届け14日）から。",
    primary: ["url", "自社サイトを踏まえた発信・集客の具体案を見る"],
    secondary: ["contact", "無料で相談する（結果を引き継ぐ）"],
  },
  single_agent: {
    title: "1業務限定のAIエージェント構築",
    conclusion: "「何でもできるAI」ではなく、検証できる1つの業務・1つの指標（KPI）に絞って導入するのが失敗しにくい方法です。",
    why: "対象範囲が広いほど例外処理と保守コストが膨らみ、社内で定着しづらくなるためです。",
    points: [
      ["構成の考え方", "定型処理は通常のスクリプトや既存API連携、文章の分類や下書きは軽量・高速モデル、曖昧な判断は高精度モデルと、人への保留・引き継ぎに分けます。"]],
    questions: [
      "最初に試す1業務と、良し悪しを測る1つの指標は何か？",
      "AIが判断に迷ったとき、誰が引き取るか決まっているか？",
      "AIに触らせるデータの範囲と、月額費用の上限をどこに置くか？"],
    entry: "入口は、1業務に絞った小さなAI導入から。",
    primary: ["url", "自社サイトから対象業務の具体仮説を見る"],
    secondary: ["contact", "無料で相談する（結果を引き継ぐ）"],
  },
  inhouse_enablement: {
    title: "設計・評価基盤だけ伴走（内製化型）",
    conclusion: "丸投げの受託開発ではなく、評価用テスト・権限管理・監査ログを残して、社内チームへ引き継ぐ進め方が合います。",
    why: "開発体制がある場合、中身の見えない外注品は、モデル更新や仕様変更のたびに保守が止まりやすいためです。",
    points: [
      ["構成の考え方", "プロンプトやモデルを変えても精度の劣化に気づける回帰テスト（Eval）、アクセス権限の境界、APIコストの上限と停止条件を、初期から組み込みます。"],
      ["おすすめの進め方", "1〜2週間の設計・要件整理から入り、手順書と評価基盤を社内に残します。"]],
    questions: [
      "精度を比べるための正解データを、実業務から用意できるか？",
      "AIに渡す権限と、操作ログの保存先・確認担当は決まっているか？",
      "APIコストの上限と、超えたときに止める条件を決めているか？"],
    entry: "入口は、1〜2週間の設計・要件整理から。",
    primary: ["contact", "無料で相談する（内製化・設計相談として引き継ぐ）"],
    secondary: ["url", "会社URLから改善対象の仮説案も見る"],
  },
  matching: {
    title: "外部開発者の活用・マッチング",
    conclusion: "社内で抱え込む前に、要件を1業務に絞って、外部のAI開発者・実務者と小さく組むのが現実的です。",
    why: "固定費や長期契約をいきなり背負うより、範囲を切った初期検証で相性と技術力を見極める方が、失敗したときの負担を抑えられるためです。",
    points: [
      ["発注時に確認する3点", "データ連携の権限範囲／誤出力があったときの人への引き継ぎ／納品後の保守責任と月額API費の目安。"]],
    questions: [
      "開発者に渡すデータと、渡してはいけないデータを分けられるか？",
      "最初の検証で「ここまでできたら合格」と言える条件は何か？",
      "納品後の保守と月額API費は、誰が負担・管理するか？"],
    entry: "入口は、1業務に絞った外部開発者との小さな検証から。",
    primary: ["remokita", "AI開発者を無料で探す（リモきたへ引き継ぐ）"],
    secondary: ["url", "先に会社URLから整理すべき課題の下書きを見る"],
  },
};

const RISKS = {
  unused: "最初から全社展開せず、現場担当者1〜2人が毎週使う1画面・1手順だけに絞ります。公開後2週間で使われなければ手順を削る、という基準を先に決めておきます。",
  incident: "AIの直接送信・自動確定は避け、必ず人の確認を挟みます。入力が学習に使われないAPIの契約、権限範囲、機密情報のマスキングを先に決めます。",
  fragile: "特定のモデルやプロンプトに依存しすぎない設計にします。変更の前後に、同じテストデータで精度を比べる簡単な評価チェックを残します。",
  approval: "「AI導入」ではなく「月〇時間の削減」「ミス〇件の抑制」など、検証できる1つの指標に言い換えます。「やらない方がよい業務」の仕分け結果も一緒に稟議へ添付すると通りやすくなります。",
};

const EXAMPLES = {
  office: "問い合わせの一次分類・回答案の下書き、会議メモや書類の照合補助",
  retail: "SNS発信・販促文の統一、在庫・売上変化の定期レポート化",
  construction: "見積・現場連絡・案件情報の整理、施工実績のSNS/Web発信",
  team: "社内ナレッジ検索、定例報告やタスク引き継ぎの整理",
  manufacturing: "点検記録・手順書の検索補助、見積・納期確認の定型連絡",
  hospitality: "多言語の問い合わせ対応の下書き、季節プラン・地域情報の発信統一",
  logistics: "配車・伝票まわりの確認補助、遅延・変更連絡のテンプレート化",
  agriculture: "販路向け発信の継続、記録・出荷データの整理補助",
};

const LINK = {
  sns: { label: "公式SNSの統一（基本50,000円・お届け14日）", href: "/guide#services" },
  meo: { label: "MEOローカル集客", href: "/meo" },
  fdm: { label: "FDM（マーケティング部門のAI化）", href: "/fdm" },
  agent: { label: "業務AIエージェント（問い合わせ分類・回答案・照合補助）", href: "/ai-agent" },
  genba: { label: "現場つなぎ（工務店向け・開発中）", href: "https://genba.aisupports.cc/" },
  pl: { label: "売上・粗利・PL分析", href: "/retail-profit-analytics" },
  magazine: { label: "AI実践マガジンで他社の進め方を読む", href: "/magazine", kind: "magazine" },
};

function linksFor(type, { issue, industry }) {
  if (type === "prep_first") return [LINK.magazine];
  if (type === "sns_standard") return [LINK.sns, LINK.meo, LINK.fdm];
  if (type !== "single_agent") return [];
  if (issue === "ops") return [LINK.agent];
  if (issue === "finance") return [LINK.pl];
  if (issue === "field") return industry === "construction" ? [{ ...LINK.genba, strong: true }, LINK.agent] : [LINK.agent, LINK.genba];
  return [];
}

export function buildResult(answers) {
  const type = decide(answers);
  const notes = [];
  let warning = "";
  if (type === "matching" && answers.data === "unstructured")
    warning = "先に、対象の1業務の手順を1枚にまとめてください。「誰が・何を入力し・何が出たら完了か」が決まらないまま開発者に頼むと、見積もりがぶれ、作り直しになりやすくなります。募集はその後で十分間に合います。";
  if (type === "sns_standard" && answers.team === "inhouse_dev")
    notes.push("社内で運用・自動化基盤まで組みたい場合は、相談時にその旨を添えると設計支援として進められます。");
  if (type === "single_agent" && answers.issue === "unknown")
    notes.push("まずはURL診断で、最初に試すべき1業務の候補を絞り込むのがおすすめです。");
  return { type, ...TYPES[type], warning, notes, risk: RISKS[answers.risk], example: EXAMPLES[answers.industry] || "", links: linksFor(type, answers) };
}

export function answerRows(answers) {
  return QUESTIONS.filter((q) => !(q.key === "industry" && answers.industry === "skip"))
    .map((q) => [q.label, q.options.find(([id]) => id === answers[q.key])[1]]);
}

const numbered = (list) => list.map((t, i) => `${i + 1}. ${t}`).join("\n");
export const checksText = (answers) => `【社内確認チェック3項目】\n${numbered(buildResult(answers).questions)}`;

// Slack / Teams / メールにそのまま貼れるプレーンテキスト。
export function summaryText(answers) {
  const r = buildResult(answers);
  return [
    "【AI活用・見極め診断の結果】", r.title, "",
    ...(r.warning ? [`■ 先に確認すること\n${r.warning}`, ""] : []),
    `■ 結論\n${r.conclusion}`, "", `■ 理由\n${r.why}`, "",
    `■ 最初に押さえる失敗予防ポイント\n${r.risk}`, "",
    ...(r.example ? [`■ 業種の例\n${r.example}`, ""] : []),
    `■ 社内の決裁者・情シスに確認すべき3つの質問\n${numbered(r.questions)}`, "",
    `■ 回答\n${answerRows(answers).map(([k, v]) => `・${k}：${v}`).join("\n")}`, "",
    "※選択式の簡易診断です。実際の判断は現場の状況を確認してから行ってください。",
  ].join("\n");
}

// 相談フォームの本文へ足す文章。保存値は必ず検証してから使う。
export function contactText(stored) {
  const a = validAnswers(stored);
  if (!a) return "";
  return `【選択式診断の結果】\n${buildResult(a).title}\n${answerRows(a).map(([k, v]) => `・${k}：${v}`).join("\n")}`;
}

const REMOKITA_INDUSTRY = { retail: "小売・卸売", construction: "建設・不動産", manufacturing: "製造業", hospitality: "宿泊・飲食" };
const WORKFLOW = {
  sns: "SNS・Webからの発信と集客", ops: "問い合わせ対応・事務・データ照合", field: "見積・現場連絡・案件管理",
  finance: "売上・粗利の把握と分析", unknown: "AIで改善する業務の洗い出し",
};
const memo = (a) => "（選択式診断の回答）" + answerRows(a).map(([k, v]) => `${k}：${v}`).join("／");

// リモきたが受け取る項目は固定なので、未知の項目は足さず既存の文章欄だけを使う。
// draft があればURL診断の下書きに回答を追記し、なければ回答だけで下書きを作る。
export function remokitaDraft(answers, draft = null) {
  if (draft) {
    const note = memo(answers), base = draft.currentProcess || "";
    return { ...draft, currentProcess: (base ? base.slice(0, 1999 - note.length) + "\n" : "") + note };
  }
  return {
    industry: REMOKITA_INDUSTRY[answers.industry] || "その他",
    targetWorkflow: WORKFLOW[answers.issue],
    rawProblem: `${answerRows(answers)[0][1]}。社内だけでは手が足りず、1業務に絞って小さく試せる外部の開発者を探しています。`,
    currentProcess: memo(answers),
    desiredOutcome: "対象を1業務に絞った小さな検証から始め、効果と保守のしやすさを確かめたい。",
  };
}
