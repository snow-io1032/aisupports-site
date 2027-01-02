import test from "node:test";
import assert from "node:assert/strict";
import { QUESTIONS, answerRows, buildResult, contactText, decide, fromHash, remokitaDraft, summaryText, toHash, validAnswers } from "../app/experience/selfCheck.mjs";

const ids = (key) => QUESTIONS.find((q) => q.key === key).options.map(([id]) => id);
const make = (o) => ({ issue: "ops", data: "saas", team: "no_staff", risk: "unused", industry: "skip", ...o });
const every = function* () {
  for (const issue of ids("issue")) for (const data of ids("data")) for (const team of ids("team"))
    for (const risk of ids("risk")) for (const industry of ids("industry")) yield { issue, data, team, risk, industry };
};

test("need_dev は全ての業務で matching", () => {
  for (const issue of ids("issue")) for (const data of ids("data")) assert.equal(decide(make({ issue, data, team: "need_dev" })), "matching");
});
test("未整理は prep_first。ただしSNSは sns_standard", () => {
  assert.equal(decide(make({ data: "unstructured", issue: "ops" })), "prep_first");
  assert.equal(decide(make({ data: "unstructured", issue: "unknown" })), "prep_first");
  assert.equal(decide(make({ data: "unstructured", issue: "sns" })), "sns_standard");
});
test("社内開発者がいれば inhouse_enablement", () => assert.equal(decide(make({ team: "inhouse_dev" })), "inhouse_enablement"));
test("財務は single_agent でPL分析を案内", () => {
  const r = buildResult(make({ issue: "finance" }));
  assert.equal(r.type, "single_agent");
  assert.equal(r.links[0].href, "/retail-profit-analytics");
});
test("建設の現場業務は現場つなぎを強調", () => {
  const r = buildResult(make({ issue: "field", data: "semi_structured", industry: "construction" }));
  assert.equal(r.type, "single_agent");
  assert.match(r.links[0].label, /現場つなぎ/);
  assert.equal(r.links[0].strong, true);
  assert.ok(!buildResult(make({ issue: "field", industry: "retail" })).links.some((l) => l.strong));
});
test("SNS×社内開発者は内製化の補足を出す", () => {
  const r = buildResult(make({ issue: "sns", team: "inhouse_dev" }));
  assert.equal(r.type, "sns_standard");
  assert.match(r.notes.join(), /設計支援/);
});
test("開発者を探していても、未整理なら先に注意を出す", () => {
  assert.match(buildResult(make({ team: "need_dev", data: "unstructured" })).warning, /1枚にまとめて/);
  assert.equal(buildResult(make({ team: "need_dev" })).warning, "");
});
test("全2,880通りで結果・要約・共有リンクが成り立つ", () => {
  let n = 0;
  for (const a of every()) {
    n++;
    const r = buildResult(a);
    assert.equal(r.questions.length, 3);
    assert.ok(r.title && r.risk && r.entry);
    assert.deepEqual(fromHash(toHash(a)), a);
    assert.doesNotMatch(summaryText(a), /undefined|null/);
  }
  assert.equal(n, 5 * 4 * 4 * 4 * 9);
});
test("改ざんされた値は捨てる", () => {
  const good = make({});
  assert.equal(fromHash(""), null);
  assert.equal(fromHash("#check"), null);
  assert.equal(fromHash("#diag_issue=%E0%A4%A&diag_data=x"), null);
  for (const bad of ["<img src=x onerror=alert(1)>", "__proto__", "constructor", "", null, 1, ["ops"]])
    for (const key of ["issue", "data", "team", "risk"]) assert.equal(validAnswers({ ...good, [key]: bad }), null);
  assert.equal(validAnswers({ ...good, industry: "<script>" }).industry, "skip");
  assert.equal(contactText({ issue: "<b>" }), "");
  assert.equal(contactText(null), "");
});
test("リモきたへは既存の項目だけを、必要な文字数で渡す", () => {
  const known = ["industry", "targetWorkflow", "rawProblem", "currentProcess", "desiredOutcome"];
  const industries = ["製造業", "建設・不動産", "小売・卸売", "宿泊・飲食", "その他"];
  for (const a of every()) {
    const d = remokitaDraft(a);
    assert.deepEqual(Object.keys(d), known);
    assert.ok(industries.includes(d.industry) && d.targetWorkflow.length <= 160 && d.rawProblem.length >= 20 && d.desiredOutcome.length >= 10);
  }
  const long = remokitaDraft(make({}), { rawProblem: "元の課題", currentProcess: "あ".repeat(2000) });
  assert.equal(long.rawProblem, "元の課題");
  assert.ok(long.currentProcess.length <= 2000);
  assert.match(long.currentProcess, /選択式診断の回答/);
});
test("業種を選ばなければ回答一覧に出さない", () => assert.equal(answerRows(make({})).length, 4));
