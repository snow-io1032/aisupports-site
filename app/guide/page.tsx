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

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <HomeClient initialProfitWatch={type === "profit-watch"} />
    </>
  );
}
