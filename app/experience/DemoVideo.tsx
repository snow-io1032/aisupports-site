"use client";
import { useRef, useState } from "react";

// 動画ファイルはテキスト形式で配信し、ブラウザ内で復元して再生する。
const cards = [
  {
    title: "入口は1業務から",
    body: "公式SNSを統一し投稿の仕組みを作ります。基本50,000円・お届け14日。アカウント棚卸し、統一プロフィール、投稿の型、AI運用設計まで納品します。",
  },
  {
    title: "現場に入って作り直す",
    body: "戦略立案からAIエージェント実装、業務の組み直し、社内定着まで一貫して担います。ツールを渡して終わりにはしません。",
  },
  {
    title: "数字の切り口も",
    body: "過払い・未収金チェック（Profit Watch）はサービスの一つです。入った先で、まず数字を見て、効果を確かめてから広げます。",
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
      const res = await fetch("/fdm-explainer.mp4.b64");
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
    <section className="sec" id="demo-video" aria-label="FDM 説明動画">
      <div className="wrap">
        <p className="kicker">FDM 説明動画</p>
        <h2 className="h2">現場に入って、<span className="ln">マーケティングを作り直す。</span></h2>
        <p className="p-lead">
          FDMが何をする人なのか、45秒の動画でご覧ください。
        </p>
        <div style={{ position: "relative", marginTop: 36, borderRadius: 24, overflow: "hidden", background: "#081c3c", aspectRatio: "16 / 9" }}>
          <video
            ref={videoRef}
            controls={state === "ready"}
            playsInline
            preload="none"
            style={{ width: "100%", height: "100%", display: "block" }}
            aria-label="FDM 説明動画"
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
              {state === "loading" ? "読み込んでいます…" : state === "error" ? "読み込めませんでした。もう一度お試しください" : "説明動画を見る（45秒）"}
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
