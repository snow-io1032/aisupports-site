import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Creator Income Workbook for Foreign Creators in Japan — AISupports",
  description: "Free registration plus a USD 39 workbook to reconcile platform income and prepare a clean handover for your tax accountant in Japan.",
};

export default function Page() {
  return (
    <main style={{ padding: "clamp(48px,8vw,96px) clamp(20px,6vw,80px)" }}>
      <div style={{ maxWidth: 880, margin: "0 auto", background: "#f6f2e8", border: "1px solid #e7e2d6", borderRadius: 20, padding: "clamp(24px,4vw,44px)" }}>
        <small style={{ letterSpacing: ".18em", color: "#b7791f", fontWeight: 700 }}>FOR FOREIGN CREATORS IN JAPAN</small>
        <h1 style={{ fontSize: "clamp(26px,3.6vw,38px)", lineHeight: 1.25, margin: "12px 0" }}>Reconcile your platform income. Hand your tax accountant a clean file.</h1>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: "#33363f" }}>
          Register free to receive a one-page checklist and a sample tab. The full workbook (USD 39, one-time) helps you match payouts from platforms such as YouTube, Patreon, and Etsy against your bank deposits, and prepare an organized handover for a Japanese tax accountant. We never hold your tax data: the workbook is yours, and you fill it in yourself. No password account — email registration only.
        </p>
        <h2 style={{ fontSize: 22, margin: "28px 0 10px" }}>Free registration</h2>
        <p style={{ fontSize: 15, lineHeight: 1.8, color: "#33363f" }}>
          Purpose of use: we use your registration only to send the checklist and sample tab, and — only if you tick the consent box below — to contact you about work introductions from Japanese companies. We do not use it for anything else. This is not a PR-matching platform and we do not promise PR deals. Registering your interest in work introductions does not guarantee that work will be introduced.
        </p>
        <form action="https://formspree.io/f/mqegppnz" method="POST" style={{ display: "grid", gap: 14 }}>
          <input type="hidden" name="_subject" value="Creator Workbook free registration" />
          <input type="hidden" name="form" value="creator-workbook-registration" />
          <label>Your email<input name="email" type="email" required autoComplete="email" maxLength={254} style={{ display: "block", width: "100%", padding: 10, marginTop: 6 }} /></label>
          <label>Platforms you earn from (e.g. YouTube, Patreon, Etsy)<input name="platforms" type="text" maxLength={300} style={{ display: "block", width: "100%", padding: 10, marginTop: 6 }} /></label>
          <label>Where in Japan do you live? (city / prefecture)<input name="area" type="text" maxLength={200} style={{ display: "block", width: "100%", padding: 10, marginTop: 6 }} /></label>
          <label>SNS accounts (optional, e.g. Instagram / YouTube / TikTok handles)<input name="sns_accounts" type="text" maxLength={500} style={{ display: "block", width: "100%", padding: 10, marginTop: 6 }} /></label>
          <label>Follower scale (optional, e.g. Instagram 12k)<input name="follower_scale" type="text" maxLength={200} style={{ display: "block", width: "100%", padding: 10, marginTop: 6 }} /></label>
          <label>Languages and skills<input name="languages_skills" type="text" maxLength={500} style={{ display: "block", width: "100%", padding: 10, marginTop: 6 }} /></label>
          <label><input type="checkbox" name="job_intro_consent" value="yes" style={{ width: "auto" }} /> I am interested in work introductions from Japanese companies, and I agree to be contacted for that purpose.</label>
          <label><input type="checkbox" required style={{ width: "auto" }} /> I agree to the <a href="/privacy" target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>privacy policy (Japanese)</a>.</label>
          <button type="submit" style={{ padding: "12px 20px", borderRadius: 999, border: "none", background: "#1d4ed8", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Register free →</button>
        </form>
        <h2 style={{ fontSize: 22, margin: "32px 0 10px" }}>Full workbook — USD 39</h2>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: "#33363f" }}>One-time payment, no subscription. Delivered by email after payment.</p>
        <p><a href="https://buy.stripe.com/cNicN40L58id0WIf6Pbsc02" target="_blank" rel="noopener" style={{ display: "inline-block", padding: "12px 20px", borderRadius: 999, background: "#1d4ed8", color: "#fff", fontWeight: 700, textDecoration: "none" }}>Buy the workbook — USD 39 ↗</a></p>
      </div>
    </main>
  );
}
