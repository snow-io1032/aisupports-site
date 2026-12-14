"use client";

import { useRef, useState, FormEvent } from "react";

/* 課題掲載フォーム（リモきたと同じ jisseki.io API を使用） */
type ProblemDraft = {
  industry: string;
  employeeRange: string;
  businessArea: string;
  targetDepartment: string;
  targetWorkflow: string;
  rawProblem: string;
  currentProcess: string;
  desiredOutcome: string;
};

const DRAFT_API = "https://jisseki.io/api/trpc/matching.problems.";
const INDUSTRIES = ["製造業", "建設・不動産", "小売・卸売", "医療・福祉", "IT・情報通信", "士業・コンサルティング", "宿泊・飲食", "教育", "その他"];
const EMPLOYEE_RANGES = ["1〜9名", "10〜49名", "50〜99名", "100〜299名", "300名以上"];

async function callDraftApi(name: string, payload: Record<string, unknown>) {
  const res = await fetch(DRAFT_API + name, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ json: payload }),
  });
  const data = await res.json().catch(() => null);
  const result = data?.result?.data?.json;
  if (!result) {
    throw new Error(data?.error?.json?.message || "処理に失敗しました。時間をおいて再度お試しください。");
  }
  return result;
}

const draftInputStyle = {
  width: "100%", marginTop: 6, border: "1px solid var(--line, #e7e2d6)", borderRadius: 12,
  padding: "12px 14px", fontSize: 15, lineHeight: 1.7, background: "#fff",
  color: "var(--ink, #16181d)", fontFamily: "inherit",
} as const;
const draftLabelStyle = { display: "block", fontSize: 13, fontWeight: 700, color: "var(--sub, #5b6069)" } as const;

export default function ProblemDraftForm() {
  const [url, setUrl] = useState("");
  const [draft, setDraft] = useState<ProblemDraft | null>(null);
  const [contactEmail, setContactEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState<"" | "draft" | "publish">("");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  const update = (key: keyof ProblemDraft, value: string) =>
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));

  const handleDraft = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(""); setDone(""); setBusy("draft");
    try {
      const d = await callDraftApi("draftFromUrl", { url: url.trim() });
      setDraft({
        industry: d.industry || "その他",
        employeeRange: d.employeeRange || "10〜49名",
        businessArea: d.businessArea,
        targetDepartment: d.targetDepartment,
        targetWorkflow: d.targetWorkflow || "",
        rawProblem: d.rawProblem || "",
        currentProcess: d.currentProcess || "",
        desiredOutcome: d.desiredOutcome || "",
      });
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "下書きの作成に失敗しました。時間をおいて再度お試しください。");
    } finally { setBusy(""); }
  };

  const handlePublish = async () => {
    if (!draft) return;
    setError(""); setBusy("publish");
    try {
      const res = await callDraftApi("submit", {
        industry: draft.industry.trim(),
        employeeRange: draft.employeeRange.trim(),
        businessArea: draft.businessArea,
        targetDepartment: draft.targetDepartment,
        targetWorkflow: draft.targetWorkflow.trim(),
        rawProblem: draft.rawProblem.trim(),
        currentProcess: draft.currentProcess.trim(),
        desiredOutcome: draft.desiredOutcome.trim(),
        contactEmail: contactEmail.trim(),
        distributionConsent: consent,
        source: "remokita",
      });
      await callDraftApi("confirm", { id: res.id, challengeCategory: res.summary.challengeCategory });
      setDraft(null);
      setDone(consent
        ? "ありがとうございます。課題の掲載が完了し、SNSでの周知と、数万人の副業希望メンバーへの発信を行います。会社名は公開されません。"
        : "課題の掲載が完了しました。発信の同意がなかったため、SNS・メンバーへの発信は行いません。会社名は公開されません。");
    } catch (err) {
      setError(err instanceof Error ? err.message : "掲載に失敗しました。時間をおいて再度お試しください。");
    } finally { setBusy(""); }
  };

  const industryOptions = draft && !INDUSTRIES.includes(draft.industry) ? [draft.industry, ...INDUSTRIES] : INDUSTRIES;
  const rangeOptions = draft && !EMPLOYEE_RANGES.includes(draft.employeeRange) ? [draft.employeeRange, ...EMPLOYEE_RANGES] : EMPLOYEE_RANGES;



  return (
    <section id="post" aria-labelledby="post-h" style={{ padding: "clamp(48px, 7vw, 88px) 0" }}>
      <div className="wrap">
        <div style={{ background: "var(--bg2, #f6f2e8)", border: "1px solid var(--line, #e7e2d6)", borderRadius: 24, padding: "clamp(28px, 4.5vw, 56px)" }}>
          <p className="kicker">Post your challenge</p>
          <h2 id="post-h" style={{ fontSize: "clamp(26px, 3.6vw, 42px)", lineHeight: 1.45, margin: "14px 0" }}>
            自社URLを入れるだけ。課題の掲載まで、ここで完結します。
          </h2>
          <p style={{ color: "var(--sub, #5b6069)", maxWidth: 860, lineHeight: 1.9 }}>
            会社のWebサイトのURLを入れると、AIが事業内容から「AIで解決できる課題」の下書きを推測して作ります。内容を確認・修正して、そのままこの画面で掲載できます。別のサイトへ移動する必要はありません。会社名やURLが公開されることはなく、確認なしに掲載されることもありません。
          </p>
          <form onSubmit={handleDraft} style={{ display: "flex", gap: 12, marginTop: 26, flexWrap: "wrap" }}>
            <input
              type="url" required value={url} onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.co.jp" aria-label="自社URL"
              style={{ ...draftInputStyle, flex: "1 1 320px", marginTop: 0, borderRadius: 999, minHeight: 54, padding: "0 24px" }}
            />
            <button type="submit" className="btn btn-ink" disabled={busy !== ""}>
              {busy === "draft" ? "下書きを作成中…" : "下書きを作る →"}
            </button>
          </form>
          <p style={{ marginTop: 16, fontSize: 14, color: "var(--sub, #5b6069)" }}>
            掲載は無料です。下書きは推測のため、実態と違うところはその場で修正できます。URLがなくても、
            <a href="https://remote.aisupports.cc/#post" style={{ color: "var(--accent-deep, #8a5a12)", fontWeight: 700, textDecoration: "underline" }}>課題を直接入力して掲載</a>
            できます。
          </p>
          {error && (
            <div role="alert" style={{ marginTop: 18, borderLeft: "3px solid #b3402a", background: "#fdf1ec", padding: "12px 16px", fontSize: 14, lineHeight: 1.8 }}>
              {error} うまくいかない場合は、
              <a href="https://remote.aisupports.cc/#post" style={{ fontWeight: 700, textDecoration: "underline" }}>リモきたの掲載フォーム</a>
              からも掲載できます。
            </div>
          )}
          {draft && (
            <div ref={resultRef} style={{ marginTop: 30, background: "#fff", border: "1px solid var(--line, #e7e2d6)", borderLeft: "4px solid var(--accent, #b7791f)", borderRadius: 18, padding: "clamp(22px, 3.5vw, 36px)" }}>
              <span style={{ display: "inline-block", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: "var(--accent-deep, #8a5a12)", background: "var(--accent-soft, #f4e7cf)", borderRadius: 999, padding: "5px 14px" }}>AIが推測した下書き</span>
              <p style={{ marginTop: 14, fontWeight: 700 }}>内容をご確認ください。直したいところは、そのまま書き換えられます。</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 20 }}>
                <label style={draftLabelStyle} htmlFor="pd-industry">業種
                  <select id="pd-industry" style={draftInputStyle} value={draft.industry} onChange={(e) => update("industry", e.target.value)}>
                    {industryOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
                  </select>
                </label>
                <label style={draftLabelStyle} htmlFor="pd-range">従業員数
                  <select id="pd-range" style={draftInputStyle} value={draft.employeeRange} onChange={(e) => update("employeeRange", e.target.value)}>
                    {rangeOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
                  </select>
                </label>
                <label style={{ ...draftLabelStyle, gridColumn: "1 / -1" }} htmlFor="pd-workflow">AIで解決したい業務
                  <input id="pd-workflow" style={draftInputStyle} maxLength={160} value={draft.targetWorkflow} onChange={(e) => update("targetWorkflow", e.target.value)} />
                </label>
                <label style={{ ...draftLabelStyle, gridColumn: "1 / -1" }} htmlFor="pd-problem">課題・困りごと
                  <textarea id="pd-problem" style={draftInputStyle} rows={4} maxLength={2000} value={draft.rawProblem} onChange={(e) => update("rawProblem", e.target.value)} />
                </label>
                <label style={{ ...draftLabelStyle, gridColumn: "1 / -1" }} htmlFor="pd-current">いまのやり方
                  <textarea id="pd-current" style={draftInputStyle} rows={4} maxLength={2000} value={draft.currentProcess} onChange={(e) => update("currentProcess", e.target.value)} />
                </label>
                <label style={{ ...draftLabelStyle, gridColumn: "1 / -1" }} htmlFor="pd-desired">こうなったら嬉しい
                  <textarea id="pd-desired" style={draftInputStyle} rows={4} maxLength={2000} value={draft.desiredOutcome} onChange={(e) => update("desiredOutcome", e.target.value)} />
                </label>
                <label style={{ ...draftLabelStyle, gridColumn: "1 / -1" }} htmlFor="pd-email">連絡先メールアドレス
                  <input id="pd-email" style={draftInputStyle} type="email" required placeholder="提案が届いたらお知らせします" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
                </label>
              </div>
              <label style={{ display: "flex", gap: 12, alignItems: "flex-start", marginTop: 22, background: "var(--ink, #16181d)", color: "#fff", borderRadius: 14, padding: "16px 18px", fontSize: 14, lineHeight: 1.8, cursor: "pointer" }}>
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: 5, width: 18, height: 18, flexShrink: 0 }} />
                <span>この課題を、SNSでの周知と、リモートワークに興味のある数万人の副業希望メンバーへの発信に使ってよい</span>
              </label>
              <button type="button" className="btn btn-ink" style={{ marginTop: 22 }} disabled={busy !== ""} onClick={handlePublish}>
                {busy === "publish" ? "掲載中…" : "この内容で掲載する →"}
              </button>
            </div>
          )}
          {done && (
            <div role="status" style={{ marginTop: 30, background: "#fff", border: "1px solid var(--line, #e7e2d6)", borderLeft: "4px solid #2e7d4f", borderRadius: 18, padding: "clamp(22px, 3.5vw, 36px)" }}>
              <h3 style={{ fontSize: 22 }}>掲載が完了しました。</h3>
              <p style={{ marginTop: 10, color: "var(--sub, #5b6069)", lineHeight: 1.9 }}>{done}</p>
              <p style={{ marginTop: 14 }}>
                <a className="tlink" href="https://remote.aisupports.cc/#post">掲載中の課題を見る <span aria-hidden="true">→</span></a>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
