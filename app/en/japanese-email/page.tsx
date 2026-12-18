import type { Metadata } from "next";
const title = "Japanese Email Localization for Japan";
const path = "/en/japanese-email";
export const metadata: Metadata = {
  title: title + " | AISupports",
  description: "Your Japanese page is translated. Your emails aren't. We localize your newsletters, onboarding emails and product updates into Japanese, native-checked, and set them up by region and language. From $100.",
  alternates: { canonical: path },
  openGraph: { title: "Your Japanese page is translated. Your emails aren't.", locale: "en_US", url: "https://aisupports.cc" + path, description: "Japanese email localization and native check for overseas SaaS. From $100." },
};
export default function JapaneseEmailPage() {
  return (
    <main lang="en">
      <header className="wrap pg-head">
        <p className="kicker">AISupports</p>
        <h1>Your Japanese page is translated. Your emails aren&apos;t.</h1>
        <p className="p-lead"><strong>Japanese users may find you in Japanese — then your newsletter, onboarding emails and product updates arrive in English.</strong></p>
        <p>Many won&apos;t read them. Some will mark them as spam. We help overseas SaaS and online services speak to Japan in Japanese, everywhere: website, product UI, and email. As a new service, we now rewrite your emails in the language of each region and set them up to be sent that way — starting with Japan.</p>
      </header>
      <section className="sec"><div className="wrap">
        <h2 className="h2">The problem, shown not told</h2>
        <p><strong>What your Japanese user receives today</strong></p>
        <blockquote><p>Subject: Your weekly digest is ready 🚀</p><p>Hey there,<br />We&apos;ve shipped a bunch of new features this week! Check out what&apos;s new, grab your free credits before they expire, and don&apos;t forget to complete your profile to unlock everything.</p><p>[See what&apos;s new]</p></blockquote>
        <p>Readable? For many Japanese users, no. It feels like spam — even when they signed up themselves.</p>
        <p><strong>The same email, sent for Japan</strong></p>
        <blockquote><p>件名：今週のまとめが届いています</p><p>こんにちは。<br />今週、新しい機能をいくつか追加しました。内容をご確認のうえ、無料クレジットの有効期限にもご注意ください。プロフィールの入力を完了すると、すべての機能をご利用いただけます。</p><p>[新機能を見る]</p></blockquote>
        <p>Same message. One gets opened. The other gets deleted.</p>
      </div></section>
      <section className="sec"><div className="wrap">
        <h2 className="h2">What we do</h2>
        <ul className="svc-points">
          <li><strong>Japanese email, sent by region and language:</strong> newsletters, onboarding and product updates rewritten in Japanese and set up in your existing email platform (Brevo, Mailchimp, Klaviyo and others), so Japanese users receive Japanese email and the relationship doesn&apos;t break after signup.</li>
          <li><strong>Native check:</strong> a native Japanese reviewer fixes machine-translated pages and emails that quietly damage trust: wrong particles, unnatural pricing lines, tone that reads as a scam.</li>
          <li><strong>Japanese localization:</strong> website, landing pages, pricing pages and product UI, written for Japanese buyers, not word-for-word translation.</li>
        </ul>
        <p>A note on delivery: Japanese email alone does not remove spam filtering. In Japan, marketing email generally requires prior consent under the Act on Regulation of Transmission of Specified Electronic Mail, plus a working unsubscribe link and sender authentication (SPF, DKIM, DMARC). We set these up with you and do not guarantee open rates.</p>
      </div></section>
      <section className="sec"><div className="wrap">
        <h2 className="h2">Pricing</h2>
        <p>Work starts at <strong>$100</strong>.</p>
        <ul className="svc-points">
          <li>Native check, up to 1,000 words: from $100</li>
          <li>Localization, up to 2,500 words + terminology list: $150</li>
          <li>Localization + 5 Japanese X posts + 2-week SNS plan: $300</li>
          <li>Full site: about $150 per 2,500 words. Most clients start with the homepage for $150.</li>
        </ul>
        <p>Email localization is quoted by volume and frequency. Send us one English email and we will return the Japanese version as a sample before you commit.</p>
      </div></section>
      <section className="sec"><div className="wrap">
        <h2 className="h2">Send us your page or one email</h2>
        <p>We&apos;ll show you the Japanese version first. Email <a href="mailto:hello@aisupports.cc">hello@aisupports.cc</a> with your product URL or one English email you send today. We&apos;ll confirm the scope and quote before work begins. No account access is needed to start.</p>
        <p><a href="/en">← AISupports in English</a></p>
      </div></section>
    </main>
  );
}
