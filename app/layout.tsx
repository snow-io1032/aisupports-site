import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Motion from "./components/Motion";

// 全ページ共通のメタデータ。
// canonical はここでは設定しない（下層ページへ継承され、全ページがトップを指してしまうため）。
// 各ページの metadata で alternates.canonical を個別に設定する。
export const metadata: Metadata = {
  metadataBase: new URL("https://aisupports.cc"),
  title: "札幌・北海道の中小企業向けFDM｜マーケティング部門のAI化 - AISupports",
  description:
    "知らないうちに失っている利益を、見つけます。仕入単価の相違や二重請求の疑いを、請求明細と合意単価表から無料で点検。見つからなければ費用なし、回収できた分だけ成功報酬10〜20%。現場に入って仕組みまで作る支援も行います。",
  keywords: [
    "過払い", "未収金", "仕入単価照合", "二重請求", "小売DX", "利益漏れ",
    "AI導入", "業務自動化", "AIエージェント", "北海道", "中小企業DX",
  ],
  authors: [{ name: "AISupports" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    url: "https://aisupports.cc",
    title: "札幌・北海道の中小企業向けFDM｜マーケティング部門のAI化 - AISupports",
    description:
      "知らないうちに失っている利益を、見つけます。仕入単価の相違や二重請求の疑いを無料で点検。見つからなければ費用なし、回収できた分だけ成功報酬10〜20%。",
    siteName: "AISupports",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "札幌・北海道の中小企業向けFDM｜マーケティング部門のAI化 - AISupports",
    description:
      "知らないうちに失っている利益を、見つけます。仕入単価の相違や二重請求の疑いを無料で点検。見つからなければ費用なし、回収できた分だけ成功報酬10〜20%。",
  },
  icons: {
    icon: "/ais-brand.png",
    apple: "/ais-brand.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF8",
};

// Organization は事業者情報なので全ページ共通で出力する。
// FAQPage は質問を表示するページで出力する。
// 住所は公開住所（リンクタワー）で統一する。電話番号は公開しない方針のため入れない。
const postalAddress = {
  "@type": "PostalAddress",
  "postalCode": "060-0001",
  "addressCountry": "JP",
  "addressRegion": "北海道",
  "addressLocality": "札幌市中央区",
  "streetAddress": "北1条西5丁目1番4 アーバンネット札幌 リンクタワー",
};

const jsonLdOrg = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id":"https://aisupports.cc/#organization",
  "name": "AISupports",
  "alternateName": "MLMAgency",
  "url": "https://aisupports.cc",
  "description": "札幌・北海道の中小企業向けFDM。戦略立案からAIエージェント実装・業務の組み直し・社内定着まで現場に入って担います。",

  "address": postalAddress,
  "areaServed": ["札幌市", "北海道", "日本全国（リモート）"],
  "contactPoint": { "@type": "ContactPoint", "contactType": "customer support", "url": "https://aisupports.cc/guide#contact", "availableLanguage": ["ja", "en"] },
  "serviceType": ["過払い・未収金チェック", "仕入単価照合", "業務フロー構築", "AIエージェント開発", "業務自動化"],
};

const jsonLdLocal = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "AISupports",
  "url": "https://aisupports.cc",
  "description": "札幌を拠点に、中小企業のマーケティング現場へ入り込み、戦略立案から実装・定着までを担うFDMを提供。",

  "address": postalAddress,
  "areaServed": ["北海道", "札幌市"],
};


const jsonLdServices = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://aisupports.cc/fdm#service",
      "name": "FDM（マーケティング部門のAI化）",
      "description": "顧客や自社のマーケティング現場に入り込み、戦略立案からAIエージェント等を用いた実装・業務組み直し、社内定着までを一貫して担う実践型マーケター。入口は公式SNSの統一。サブスクリプションではなく、社内で自立して回るようになれば終了します。",
      "provider": { "@id": "https://aisupports.cc/#organization" },
      "areaServed": ["札幌市", "北海道", "日本全国（リモート）"],
      "url": "https://aisupports.cc/fdm",
      "offers": {
        "@type": "Offer",
        "name": "入口：公式SNS統一",
        "price": "50000",
        "priceCurrency": "JPY",
        "description": "基本50,000円・お届け14日。事前にアカウントのパスワードが分かっていることが条件です。ログイン情報はお預かりしません。",
        "url": "https://aisupports.cc/fdm"
      }
    },
    {
      "@type": "Service",
      "name": "AIに選ばれる会社になる設定（AEO）",
      "description": "AI検索やAIエージェントが会社を正しく理解し、候補に入れやすくするための設定を整えます。AI向け説明文、FAQ原稿、llms.txt、構造化データJSON-LD、確認レポート、設置手順書。AI検索で必ず上位に出ることや必ず選ばれることは保証しません。",
      "provider": { "@id": "https://aisupports.cc/#organization" },
      "areaServed": ["札幌市", "北海道", "日本全国（リモート）"],
      "url": "https://aisupports.cc/guide#contact",
      "offers": {
        "@type": "Offer",
        "price": "30000",
        "priceCurrency": "JPY",
        "description": "30,000円・お届け7日。ログイン情報はお預かりしません。",
        "url": "https://aisupports.cc/guide#contact"
      }
    }
  ]
};

const motionBoot = `(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;var r=document.documentElement;r.classList.add('motion');setTimeout(function(){if(!window.__motionOn)r.classList.remove('motion')},3500)}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <script async src="/ais-ga4.js" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLocal) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdServices) }}
        />
        {/* 動きを有効にする人だけ、表示前の要素を隠す。JSが読み込めない場合は数秒後に全部表示 */}
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+JP:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <Motion />
      </body>
    </html>
  );
}
