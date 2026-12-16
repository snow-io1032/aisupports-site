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
  title: "過払い・未収金チェック（Profit Watch）｜小売の利益漏れを無料点検 - AISupports",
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
    title: "過払い・未収金チェック（Profit Watch）｜小売の利益漏れを無料点検 - AISupports",
    description:
      "知らないうちに失っている利益を、見つけます。仕入単価の相違や二重請求の疑いを無料で点検。見つからなければ費用なし、回収できた分だけ成功報酬10〜20%。",
    siteName: "AISupports",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "過払い・未収金チェック（Profit Watch）｜小売の利益漏れを無料点検 - AISupports",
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
  "description": "過払い・未収金チェックと、現場の業務フロー構築・AIエージェント業務自動化。中小企業・地域企業向けに北海道全域で提供。",

  "address": postalAddress,
  "areaServed": "北海道",
  "serviceType": ["過払い・未収金チェック", "仕入単価照合", "業務フロー構築", "AIエージェント開発", "業務自動化"],
};

const jsonLdLocal = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "AISupports",
  "url": "https://aisupports.cc",
  "description": "札幌を拠点に、小売・地域企業へ過払い・未収金チェックと、現場の業務フロー構築・AIエージェント業務自動化を提供。",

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
