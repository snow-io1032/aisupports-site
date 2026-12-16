import type { Metadata } from "next";
import HomeClient from "../HomeClient";
import { homeFaqs } from "../data/faqs";

// トップページ専用のメタデータ。canonicalはトップ自身を指す。
export const metadata: Metadata = {
  title: "AI導入の実績と進め方 | AISupports",
  alternates: { canonical: "/guide" },
};

// FAQPageはFAQを実際に表示しているトップページだけに出力する。
const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

// output: "export"（静的出力）のため、searchParamsはサーバーで読まない。
// ?type=profit-watch の判定はHomeClient（クライアント側）が
// window.location.search から行う。
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <HomeClient />
    </>
  );
}
