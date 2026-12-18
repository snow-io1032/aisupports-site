/* 課題掲載フォーム
   jisseki.io API は aisupports.cc からのクロスオリジン呼び出しを許可していない（CORS）ため、
   入力URLを ?url= でリモきたへ渡し、遷移先で下書きを自動生成する。 */
export default function ProblemDraftForm() {
  return (
    <section id="post" aria-labelledby="post-h" style={{ padding: "clamp(48px, 7vw, 88px) 0" }}>
      <div className="wrap">
        <div style={{ background: "var(--bg2, #f6f2e8)", border: "1px solid var(--line, #e7e2d6)", borderRadius: 24, padding: "clamp(28px, 4.5vw, 56px)" }}>
          <p className="kicker">Post your challenge</p>
          <h2 id="post-h" style={{ fontSize: "clamp(26px, 3.6vw, 42px)", lineHeight: 1.45, margin: "14px 0" }}>
            自社URLを入れるだけ。課題の掲載まで、ここで完結します。
          </h2>
          <p style={{ color: "var(--sub, #5b6069)", maxWidth: 860, lineHeight: 1.9 }}>
            会社のWebサイトのURLを入れると、AIが事業内容から「AIで解決できる課題」の下書きを推測して作ります。内容を確認・修正して、そのままこの画面で掲載できます。入力したURLを引き継いで、掲載ページで下書きが自動で作られます。再入力は不要です。会社名やURLが公開されることはなく、確認なしに掲載されることもありません。
          </p>
          <form action="https://remote.aisupports.cc/" method="get" style={{ display: "flex", gap: 12, marginTop: 26, flexWrap: "wrap" }}>
            <input
              type="url" name="url" required placeholder="https://example.co.jp" aria-label="自社URL"
              style={{ flex: "1 1 320px", minHeight: 54, borderRadius: 999, border: "1px solid var(--line, #e7e2d6)", padding: "0 24px", fontSize: 15, background: "#fff", color: "var(--ink, #16181d)", fontFamily: "inherit" }}
            />
            <button type="submit" className="btn btn-ink">下書きを作る →</button>
          </form>
          <p style={{ marginTop: 16, fontSize: 14, color: "var(--sub, #5b6069)" }}>
            掲載は無料です。下書きは推測のため、実態と違うところはその場で修正できます。URLがなくても、
            <a href="https://remote.aisupports.cc/?manual=1#post" style={{ color: "var(--accent-deep, #8a5a12)", fontWeight: 700, textDecoration: "underline" }}>課題を直接入力して掲載</a>
            できます。
          </p>
        </div>
      </div>
    </section>
  );
}
