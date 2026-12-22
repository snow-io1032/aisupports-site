import { NextResponse } from "next/server";

// 会社URLから課題・解決の方向性の下書きを表示するだけのプロキシ。
// 既存の課題下書き生成（リモきたで使用中）をサーバー側から呼ぶ。
// 掲載・保存・連絡先の受付は行わない。個人情報は受け取らない。
export async function POST(req: Request) {
  let url: unknown;
  try {
    ({ url } = await req.json());
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (typeof url !== "string" || url.length > 1500) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (!/^https?:$/.test(parsed.protocol) || parsed.username || parsed.password) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const res = await fetch(
    "https://jisseki.io/api/trpc/matching.problems.draftFromUrl",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ json: { url: parsed.href } }),
      signal: AbortSignal.timeout(60000),
    },
  ).catch(() => null);
  if (!res || !res.ok) {
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
  const data = await res.json().catch(() => null);
  const d = data?.result?.data?.json;
  if (!d) return NextResponse.json({ error: "upstream" }, { status: 502 });
  return NextResponse.json({
    industry: d.industry ?? null,
    employeeRange: d.employeeRange ?? "",
    businessArea: d.businessArea ?? "",
    targetDepartment: d.targetDepartment ?? "",
    targetWorkflow: d.targetWorkflow ?? "",
    rawProblem: d.rawProblem ?? "",
    currentProcess: d.currentProcess ?? "",
    desiredOutcome: d.desiredOutcome ?? "",
  });
}
