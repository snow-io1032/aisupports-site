"use client";
import { useRef, useState } from "react";

// 動画ファイルはテキスト形式で配信し、ブラウザ内で復元して再生する。
const cards = [
  {
    title: "いくらかかるのか",
    body: "無料点検は仕入先1社分・1ヶ月分まで。見つからなければ費用はかかりません。実際に回収・相殺できた場合の条件は、個別にご相談のうえ、契約書で定めます。※3ヶ月分の照合をご希望の場合は、有料プランをご案内します。",
  },
  {
    title: "用意するファイルは2つ",
    body: "①仕入先1社分・1ヶ月分の請求明細（Excel・CSV、そのままの形で可）②合意単価が分かるもの（単価表、なければ発注書・見積書・単価改定通知の写し）。会社名・仕入先名は匿名化でき、個人名・電話番号・口座情報は不要です。整える作業はこちらで行います。",
  },
  {
    title: "セキュリティ",
    body: "預かったデータは点検目的以外に使わず、学習にも使いません。点検終了後30日以内に削除します。まずは匿名化した1社分・1ヶ月分だけで始められます。",
  },
];

export default function DemoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");

  async function loadAndPlay() {
    if (state === "ready") {
      videoRef.current?.play();
      return;
    }
    setState("loading");
    try {
      const res = await fetch("/profit-watch-demo-v6.mp4.b64");
      if (!res.ok) throw new Error(String(res.status));
      const b64 = (await res.text()).replace(/\s/g, "");
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
      const v = videoRef.current;
      if (!v) return;
      v.src = url;
      v.load();
      // 再生可能になるまで待ってから再生する。自動再生が止められた場合も、
      // 標準コントロールを出したままにして、利用者がその場で再生できるようにする。
      await new Promise<void>((resolve) => {
        const done = () => resolve();
        v.addEventListener("canplay", done, { once: true });
        v.addEventListener("loadedmetadata", done, { once: true });
        window.setTimeout(done, 10000);
      });
      setState("ready");
      try {
        await v.play();
      } catch {
        // コントロール表示済みのため、ここではエラー画面に戻さない。
      }
    } catch {
      setState("error");
    }
  }

  return (
    <section className="sec" id="demo-video" aria-label="Profit Watch 実演動画">
      <div className="wrap">
        <p className="kicker">PROFIT WATCH 実演</p>
        <h2 className="h2">ファイルを置くだけで、<span className="ln">払い過ぎが見える。</span></h2>
        <p className="p-lead">
          請求明細と合意単価を照合し、単価の相違と二重請求の疑いを金額と根拠つきで出します。
          実際の操作を62秒の動画でご覧ください。
        </p>
        <div style={{ position: "relative", marginTop: 36, borderRadius: 24, overflow: "hidden", background: "#081c3c", aspectRatio: "16 / 9" }}>
          <video
            ref={videoRef}
            controls={state === "ready"}
            playsInline
            preload="none"
            style={{ width: "100%", height: "100%", display: "block" }}
            aria-label="過払い・未収金チェック（Profit Watch）実演動画"
          />
          {state !== "ready" && (
            <button
              type="button"
              onClick={loadAndPlay}
              style={{
                position: "absolute", inset: 0, width: "100%", height: "100%",
                background: "linear-gradient(rgba(8,28,60,0.18),rgba(8,28,60,0.42)), url(/profit-watch-demo-poster.svg) center / cover no-repeat", color: "#fff",
                textShadow: "0 2px 14px rgba(8,28,60,0.85)",
                border: 0, cursor: "pointer", font: "inherit", fontWeight: 700,
                fontSize: "clamp(18px,2.4vw,28px)", display: "flex",
                flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14,
              }}
            >
              <span aria-hidden="true" style={{
                width: 76, height: 76, borderRadius: "50%", background: "#fff", color: "#103596",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, paddingLeft: 6,
                boxShadow: "0 10px 34px rgba(8,28,60,0.45)", textShadow: "none",
              }}>▶</span>
              {state === "loading" ? "読み込んでいます…" : state === "error" ? "読み込めませんでした。もう一度お試しください" : "実演動画を見る（62秒）"}
            </button>
          )}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20, marginTop: 36 }}>
          {cards.map((c) => (
            <article key={c.title} style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 18, padding: "26px 28px" }}>
              <h3 style={{ margin: "0 0 10px", fontSize: 20 }}>{c.title}</h3>
              <p style={{ margin: 0, color: "var(--sub)", lineHeight: 1.85 }}>{c.body}</p>
            </article>
          ))}
        </div>
        <p style={{ marginTop: 36 }}>
          <a className="btn btn-ink" href="/guide?type=profit-watch#contact">無料点検を相談する　↗</a>
        </p>
      </div>
    </section>
  );
}
