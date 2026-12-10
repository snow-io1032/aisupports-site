import type { Metadata } from "next";

const title = "Japan Market Review for B2B SaaS";
const path = "/en/japan-market-review";

export const metadata: Metadata = {
  title: title + " | AISupports",
  description: "Find out what to change before you launch in Japan.",
  alternates: { canonical: path },
};

export default function JapanMarketReviewPage() {
  return (
    <main lang="en">
      <header className="wrap pg-head">
        <p className="kicker">AISupports</p>
        <h1>{title}</h1>
        <p className="p-lead"><strong>Find out what to change before you launch in Japan.</strong></p>
        <p>A Japanese translation can be accurate and still leave buyers unsure what your product does, what it costs, or how to get started. AISupports reviews your SaaS website from a Japanese buyer’s perspective and shows you what to fix first.</p>
      </header>
      <section className="sec">
        <div className="wrap">
          <h2 className="h2">What we review</h2>
          <ul className="svc-points">
            <li><strong>Your homepage:</strong> Is it clear who the product is for and why they should care?</li>
            <li><strong>Your pricing and signup:</strong> Can buyers understand the plans, start a trial, or request a demo without getting stuck?</li>
            <li><strong>Three alternatives in Japan:</strong> How do they explain their products, present pricing, and build trust? We use publicly available information and link to the sources.</li>
          </ul>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h2">What you receive</h2>
          <p>A short report in English with annotated screenshots, a prioritized list of changes, and sample Japanese rewrites for key messages and calls to action. Start with one product. You can use the report with your own team or ask us separately about implementation.</p>
          <h2 className="h2">Who it’s for</h2>
          <p>B2B SaaS teams preparing to enter Japan, or teams that already have a Japanese page and want to know where buyers may be getting stuck.</p>
          <h2 className="h2">About AISupports</h2>
          <p>We’re based in Sapporo, Japan, with hands-on experience interviewing local businesses, improving workflows, and building business software. That experience informs our review of how your product fits the way Japanese teams actually work.</p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h2">Request a Japan Market Review</h2>
          <p>Email <a href="mailto:hello@aisupports.cc">hello@aisupports.cc</a> with your product URL, the customers you want to reach in Japan, and the main question you’d like the review to answer. We’ll confirm the scope and quote before work begins. A public product URL is enough to start. No account access is needed.</p>
        </div>
      </section>
    </main>
  );
}
