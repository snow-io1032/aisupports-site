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
  title: "札幌・北海道の中小企業向けAI導入支援｜AIエージェント・業務自動化 - AISupports",
  description:
    "札幌を拠点に、北海道の中小企業・地域企業へAI導入を支援。LINE・Gmail・Excelなど今のツールのまま、問い合わせ対応や見積もり作成をAIエージェントで自動化します。まず1つの業務を無料で自動化し、効果を数字で確かめてから進められます。",
  keywords: [
    "AI導入", "業務自動化", "DX支援", "AIエージェント", "北海道",
    "中小企業DX", "ノーコード", "Dify", "LINE API", "業務効率化",
  ],
  authors: [{ name: "AISupports" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    url: "https://aisupports.cc",
    title: "札幌・北海道の中小企業向けAI導入支援｜AIエージェント・業務自動化 - AISupports",
    description:
      "札幌を拠点に、北海道の中小企業・地域企業へAI導入を支援。まず1つの業務を無料で自動化し、効果を数字で確かめてから進められます。",
    siteName: "AISupports",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "札幌・北海道の中小企業向けAI導入支援｜AIエージェント・業務自動化 - AISupports",
    description:
      "札幌を拠点に、北海道の中小企業・地域企業へAI導入を支援。まず1つの業務を無料で自動化し、効果を数字で確かめてから進められます。",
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
  "description": "中小企業・地域企業向けAI・DX支援。AIエージェント・業務自動化と、AI検索・集客サイト構築の2つに絞って提供。北海道全域対応。",

  "address": postalAddress,
  "areaServed": "北海道",
  "serviceType": ["AIエージェント開発", "業務自動化", "AI検索・集客サイト構築", "ECサイト構築"],
};

const jsonLdLocal = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "AISupports",
  "url": "https://aisupports.cc",
  "description": "札幌を拠点に、中小企業・地域企業へAIエージェント・業務自動化とAI検索・集客サイト構築を提供。",

  "address": postalAddress,
  "areaServed": ["北海道", "札幌市"],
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
