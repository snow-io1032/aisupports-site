import { QUESTIONS, answerRows, buildResult, checksText, fromHash, remokitaDraft, summaryText, toHash } from "./selfCheck.mjs";

const STORE = "ais:check";

// 利用回数だけを数える。回答・判定結果・URLは渡さない。
const count = (name) => window.dispatchEvent(new CustomEvent("ais:check", { detail: name }));

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* 下の方法を試す */ }
  const area = document.createElement("textarea");
  area.value = text; area.readOnly = true; area.style.cssText = "position:fixed;top:0;opacity:0";
  document.body.append(area); area.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { /* 失敗として表示する */ }
  area.remove();
  return ok;
}

// 引き継ぎ内容はリンクのhrefに書かない（解析ツールのクリック計測に残さないため）。
export function openRemokita(draft) {
  window.open("https://remote.aisupports.cc/#draft=" + encodeURIComponent(JSON.stringify(draft)), "_blank", "noopener");
}

export function mountSelfCheck(root) {
  const q = (s) => root.querySelector(s);
  const app = q("#checkApp"), live = q("#checkLive"), section = q("#check"), badge = q("#checkBadge"), hint = q("#entryHint");
  const none = { answers: () => null, save() {}, dispose() {} };
  if (!app || !live || !section || !badge || !hint) return none;
  const defaultHint = hint.textContent;
  const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  let answers = {}, done = null, step = 0, started = false, shownAt = 0;

  const el = (tag, text, parent, cls) => {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    if (parent) parent.append(n);
    return n;
  };
  const button = (text, parent, cls, onclick) => {
    const b = el("button", text, parent, cls);
    b.type = "button"; b.onclick = onclick;
    return b;
  };
  const save = () => {
    try {
      if (done) sessionStorage.setItem(STORE, JSON.stringify(done)); else sessionStorage.removeItem(STORE);
    } catch { /* 保存できなくても画面移動は続ける */ }
  };

  function toUrl() {
    const box = q("#diagnosis");
    box.scrollIntoView({ behavior: smooth, block: "start" });
    // 指で操作する端末ではキーボードが開いて邪魔になるため、フォーカスしない。
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) q("#draftForm input").focus({ preventScroll: true });
  }

  function settle(heading, move) {
    shownAt = performance.now();
    if (!move) return;
    heading.focus({ preventScroll: true });
    // 質問・結果の先頭が固定ヘッダーの下に隠れる、または画面の下の方にあるときだけ動かす。
    const top = app.getBoundingClientRect().top;
    if (top < 80 || top > innerHeight * 0.6) app.scrollIntoView({ behavior: smooth, block: "start" });
  }

  function renderBadge() {
    badge.replaceChildren();
    badge.hidden = !done;
    hint.textContent = done ? buildResult(done).entry : defaultHint;
    if (!done) return;
    const box = el("details", "", badge);
    el("summary", "選択式診断の結果：" + buildResult(done).title, box);
    const list = el("ul", "", box);
    for (const [k, v] of answerRows(done)) el("li", k + "：" + v, list);
    button("この結果を外す", box, "checkPlain", () => reset(false));
  }

  function renderQuestion(move) {
    const item = QUESTIONS[step];
    app.replaceChildren();
    const bar = el("div", "", app, "checkBar");
    el("span", step + 1 + " / " + QUESTIONS.length, bar);
    const track = el("i", "", bar);
    track.setAttribute("aria-hidden", "true");
    track.style.setProperty("--p", ((step + 1) / QUESTIONS.length) * 100 + "%");
    const heading = el("h3", item.title, app);
    heading.id = "checkQ"; heading.tabIndex = -1;
    const group = el("div", "", app, "checkOptions" + (item.key === "industry" ? " short" : ""));
    group.setAttribute("role", "radiogroup"); group.setAttribute("aria-labelledby", "checkQ");
    for (const [id, text] of item.options) {
      const b = button(text, group, "", () => choose(item.key, id));
      b.setAttribute("role", "radio"); b.setAttribute("aria-checked", String(answers[item.key] === id));
    }
    group.onkeydown = (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const all = [...group.children];
      all[(all.indexOf(document.activeElement) + d + all.length) % all.length].focus();
    };
    const foot = el("div", "", app, "checkFoot");
    if (step) button("← 戻る", foot, "checkPlain", () => { step--; renderQuestion(true); });
    button("診断せずに会社URLから見る ↓", foot, "checkPlain", () => { count("diag_skip_to_url"); toUrl(); });
    settle(heading, move);
  }

  function choose(key, id) {
    // 素早い二度押しで、次の質問まで選んでしまうのを防ぐ。
    if (performance.now() - shownAt < 250) return;
    if (!started) { started = true; count("diag_start"); }
    answers[key] = id;
    if (step < QUESTIONS.length - 1) { step++; renderQuestion(true); return; }
    done = { ...answers };
    count("diag_complete");
    renderResult(true);
  }

  function reset(move) {
    answers = {}; done = null; step = 0;
    if (fromHash(location.hash)) history.replaceState(null, "", location.pathname + location.search);
    live.textContent = "";
    renderBadge(); renderQuestion(move);
  }

  function renderResult(move) {
    const a = done, r = buildResult(a);
    app.replaceChildren();
    const heading = el("h3", r.title, app);
    heading.tabIndex = -1;
    if (r.warning) { const w = el("div", "", app, "checkWarn"); el("b", "開発者を探す前に", w); el("p", r.warning, w); }
    el("p", r.conclusion, app, "checkLead");
    for (const n of r.notes) el("p", n, app, "checkNote");
    const grid = el("dl", "", app, "checkGrid");
    const item = (k, v) => { const d = el("div", "", grid); el("dt", k, d); el("dd", v, d); };
    item("なぜこの結果か", r.why);
    for (const [k, v] of r.points) item(k, v);
    item("最初に押さえる失敗予防ポイント", r.risk);
    if (r.example) item("業種の例", r.example);

    if (r.links.length) {
      const ul = el("ul", "", app, "checkLinks");
      for (const l of r.links) {
        const link = el("a", l.label + (l.href.startsWith("/") ? " →" : " ↗"), el("li", "", ul), l.strong ? "strong" : "");
        link.href = l.href;
        if (!l.href.startsWith("/")) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
        link.addEventListener("click", () => count(l.kind === "magazine" ? "diag_to_magazine" : "diag_to_service"));
      }
    }

    const ask = el("div", "", app, "checkAsk");
    el("h4", "社内の決裁者・情シスに確認すべき3つの質問", ask);
    const ol = el("ol", "", ask);
    for (const t of r.questions) el("li", t, ol);

    const say = async (b, text, event) => {
      const label = b.dataset.label || (b.dataset.label = b.textContent);
      const ok = await copy(text);
      b.textContent = live.textContent = ok ? "コピーしました" : "コピーできませんでした";
      if (ok) count(event);
      setTimeout(() => { b.textContent = label; live.textContent = ""; }, 2200);
    };
    const go = {
      url: () => { count("diag_to_url_section"); toUrl(); },
      contact: () => { count("diag_to_contact"); save(); location.href = "/guide#contact"; },
      remokita: () => { count("diag_to_remokita"); openRemokita(remokitaDraft(a)); },
      copyChecks: (e) => say(e.currentTarget, checksText(a), "diag_copy_summary"),
    };
    const main = el("div", "", app, "checkMain");
    button(r.primary[1], main, "checkPrimary", go[r.primary[0]]);
    button(r.secondary[1], main, "checkSecondary", go[r.secondary[0]]);
    if (r.type === "matching") el("p", "リモきたで内容を確認してから無料で掲載できます。会社名とURLは掲載されません。", app, "checkSmall");

    const foot = el("div", "", app, "checkFoot");
    button("診断要約と確認質問をコピー", foot, "checkPlain", (e) => say(e.currentTarget, summaryText(a), "diag_copy_summary"));
    button("この結果のリンクをコピー", foot, "checkPlain", (e) => say(e.currentTarget, location.origin + "/" + toHash(a), "diag_copy_share_link"));
    button("やり直す", foot, "checkPlain", () => reset(true));
    renderBadge();
    if (move) live.textContent = "診断結果：" + r.title;
    settle(heading, move);
  }

  // 共有リンクからの復元。不正な値は無視して、最初の質問を表示する。
  function restore() {
    const shared = fromHash(location.hash);
    if (!shared) return false;
    answers = { ...shared }; done = shared; step = QUESTIONS.length - 1;
    renderResult(false);
    section.scrollIntoView({ block: "start" });
    return true;
  }
  const onHash = () => restore();
  window.addEventListener("hashchange", onHash);
  if (!restore()) { renderBadge(); renderQuestion(false); }
  return { answers: () => done, save, dispose: () => window.removeEventListener("hashchange", onHash) };
}
