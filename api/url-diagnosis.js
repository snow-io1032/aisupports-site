// 会社URLから課題・解決の方向性の下書きを表示するだけのプロキシ。
// 既存の課題下書き生成（リモきたで使用中）をサーバー側から呼ぶ。
// 掲載・保存・連絡先の受付は行わない。個人情報は受け取らない。
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST' || !['https://aisupports.cc', 'https://www.aisupports.cc'].includes(req.headers.origin) || req.headers['content-type'] !== 'application/json') return res.status(403).end()
  try {
    if (process.env.VERCEL_ENV !== 'production') return res.status(403).end()
    const url = new URL(req.body?.url)
    if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.port || url.href.length > 1500 || !/^([a-z0-9-]+\.)+[a-z]{2,63}$/i.test(url.hostname) || /\.(local|internal|localhost)$/i.test(url.hostname)) return res.status(400).json({ error: 'invalid' })
    url.hash = ''
    const r = await fetch('https://jisseki.io/api/trpc/matching.problems.draftFromUrl', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ json: { url: url.href } }), signal: AbortSignal.timeout(55000) })
    if (!r.ok) return res.status(502).json({ error: 'upstream' })
    const d = (await r.json()).result?.data?.json
    if (!d) return res.status(502).json({ error: 'upstream' })
    return res.status(200).json({
      industry: d.industry ?? null,
      employeeRange: d.employeeRange ?? '',
      businessArea: d.businessArea ?? '',
      targetDepartment: d.targetDepartment ?? '',
      targetWorkflow: d.targetWorkflow ?? '',
      rawProblem: d.rawProblem ?? '',
      currentProcess: d.currentProcess ?? '',
      desiredOutcome: d.desiredOutcome ?? '',
    })
  } catch {
    return res.status(502).json({ error: 'upstream' })
  }
}
