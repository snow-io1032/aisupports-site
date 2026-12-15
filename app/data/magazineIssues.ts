export type MagazineIssue = {
  date: string;
  title: string;
  description: string;
  verifiedAt: string;
  world?: {
    region: string; country: string; company: string; lead: string;
    sections: { heading: string; paragraphs: string[] }[];
    sources: { label: string; url: string }[];
    related: { label: string; url: string };
  };
};

// Add only reviewed, publication-approved editions. New entries require a rebuild.
export const magazineIssues: MagazineIssue[] = [
  {
    "date": "2026-12-15",
    "title": "AIで納品書の転記ミスを減らすには？ チリの物流会社KLog.coに学ぶ",
    "description": "チリのKLog.coは、貿易書類の読み取りと不足情報の確認にAIを活用。日本の中小企業が納品書10枚で試せる照合方法と、効果を測る指標を紹介します。",
    "verifiedAt": "2026-12-15",
    "world": {
      "region": "南米",
      "country": "チリ",
      "company": "KLog.co",
      "lead": "「12」と書いてあるのは、12箱なのか、12個なのか。AIに伝票を読ませるとき、数字だけを正しく拾えても、入荷数が合うとは限りません。チリの物流会社KLog.coが取り組んだのは、書類の転記に加えて、足りない情報を見つけ、取引先に確認するところまでです。",
      "sections": [
        {
          "heading": "メールのどこにAIを使っているのか",
          "paragraphs": [
            "Microsoftの中南米向け広報は2024年12月、南米の中小企業の事例としてKLog.coを紹介しました。輸出入の荷物の内訳を記す梱包明細書や、船会社が貨物を受け取ったことを示す船荷証券をデジタル化し、手入力の作業とミスを減らしたと同社は説明しています。",
            "KLog.coの公式サイトによると、同社のAI「oktopus」は書類から必要な項目を取り出し、貨物ごとに整理します。取引先のメールにコンテナ番号や出港日が抜けていれば、確認の返信案まで作成。送る前に担当者が読み直せます。"
          ]
        },
        {
          "heading": "公表された数字から、何が分かるか",
          "paragraphs": [
            "KLog.coは、メールから33万6千件以上、書類から14万4千件以上のデータを取得したと公表しています。これは抽出したデータの件数です。処理した書類の枚数や削減時間を表す数字ではありません。",
            "今回確認した資料では、集計期間や、導入前後の誤入力率、導入費用は分かりません。自社での採算を見積もるには、担当者が確認や修正に使う時間も測る必要があります。"
          ]
        },
        {
          "heading": "日本の食品卸なら、どこから試せるか",
          "paragraphs": [
            "ここからはAISupportsによる架空の試行例です。発注書には「りんごジュース 72本」、納品書には「12箱」とあります。1箱6本なら一致しますが、入り数が不明なら照合できません。",
            "AIに渡す指示はこうです。「商品名、数量、単位、入り数を原文どおりに抜き出し、根拠の行を添えてください。入り数が書かれていなければ推測せず、確認が必要な項目と取引先への質問を一つ出してください」",
            "この場合の返信案は「納品書記載のりんごジュース12箱について、1箱あたりの本数を教えていただけますか」です。担当者はまず商品台帳を確認し、台帳でも判断できない場合だけ問い合わせます。"
          ]
        },
        {
          "heading": "納品書10枚で、効果をどう測る？",
          "paragraphs": [
            "取引先名や価格などを架空の内容に置き換えた納品書を10枚用意します。単位がそろったもの、箱と本が混ざったもの、入り数が欠けたものを含め、正しい判定を先に決めます。",
            "手作業とAIを使った場合で、①確認・修正を含む合計時間、②不一致を見逃した件数、③不要な問い合わせの件数を比べます。不明なまま「一致」と判定した伝票があれば、その帳票は人の確認に戻します。",
            "小さな試行でまず見たいのは、担当者がどの伝票で手を止めるべきかを、AIが正しく示せるかどうかです。"
          ]
        }
      ],
      "sources": [
        {
          "label": "KLog.co「oktopus」公式機能紹介・処理実績（スペイン語）",
          "url": "https://klog.co/oktopus"
        },
        {
          "label": "Microsoft Source LATAM「南米の中小企業によるAIとクラウド活用」2024年12月19日（スペイン語）",
          "url": "https://news.microsoft.com/source/latam/company-news-es/nueva-era-digital-como-las-pymes-sudamericanas-estan-revolucionando-sus-industrias-con-ia-y-nube/"
        }
      ],
      "related": {
        "url": "/magazine/2026-12-10",
        "label": "惣菜の廃棄を減らすAI活用。地域スーパーは何から始める？"
      }
    }
  },
  {
    date: "2026-12-10",
    title: "惣菜の廃棄を減らすAI活用。地域スーパーは何から始める？",
    description: "バロー20店舗の公表実証をもとに、食品廃棄、欠品、粗利、作業時間を一緒に確かめる方法を紹介します。",
    verifiedAt: "2026-12-10",
  },
  {
    date: "2026-11-28",
    title: "札幌の中小企業が、AIエージェントで業務を回す形。",
    description:
      "AISupports自身の部門別AIエージェント運用（一次情報）、国内の中小企業・自治体の公開事例4件（出典つき）、自社プロダクトJISSEKIの多言語化の作業記録。AI導入を「1業務から始める」ための実例集。",
    verifiedAt: "2026-11-28",
  },
  {
    date: "2026-11-25",
    title: "海外の中小企業は、AIをどこから使ったか。",
    description:
      "シンガポールとオーストラリアの中小企業5社のAI活用事例。問い合わせ対応、コンテンツ制作、請求処理、見積もり、データ分類。小さく始めて、時間と件数で確かめた実例を出典つきで紹介します。",
    verifiedAt: "2026-11-25",
  },
  {
    date: "2026-11-07",
    title: "AIに任せる前に、データと完成条件を整える。",
    description:
      "広告計測、短時間の雨予測、画像AIの失敗分析。今号は3本と、曖昧な仕事の依頼に必要な情報を質問してもらう、小さな実験を届けます。",
    verifiedAt: "2026-11-07",
  },
  {
    date: "2026-11-03",
    title: "任せる前に、根拠と数字を。",
    description:
      "AIニュースを現場で使える判断材料へ。5つの話題と2つの架空データ試行から、根拠・数字・確かめ方を考えるAI実践マガジン。",
    verifiedAt: "2026-11-04",
  },
];

export const getMagazineIssue = (date: string) =>
  magazineIssues.find((issue) => issue.date === date);
