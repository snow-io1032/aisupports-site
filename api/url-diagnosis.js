import { randomUUID } from 'node:crypto'

// 会社URLから課題・解決の方向性の下書きを作り、非公開のスプレッドシートに記録する。
// 既存の課題下書き生成（リモきたで使用中）をサーバー側から呼ぶ。
// 掲載・連絡先の受付は行わない。個人情報は受け取らない。
const ACTIONS = { consult: '無料で相談する', developers: 'AI開発者を無料で探す' }

// 記録に失敗しても診断は止めない。接続先と合言葉は環境変数だけに置く。
async function record(payload) {
  const endpoint = process.env.DIAGNOSIS_SHEET_URL
  const token = process.env.DIAGNOSIS_SHEET_TOKEN
  if (!endpoint || !token) return false
  try {
    const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, ...payload }), signal: AbortSignal.timeout(7000) })
    const saved = r.ok && (await r.json()).ok === true
    if (!saved) console.error('Diagnosis log rejected', r.status)
    return saved
  } catch {
    console.error('Diagnosis log failed')
    return false
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST' || !['https://aisupports.cc', 'https://www.aisupports.cc'].includes(req.headers.origin) || req.headers['content-type'] !== 'application/json') return res.status(403).end()
  try {
    if (process.env.VERCEL_ENV !== 'production') return res.status(403).end()
    if (req.body?.action !== undefined) {
      const { id, action } = req.body
      if (typeof id !== 'string' || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id) || !Object.hasOwn(ACTIONS, action)) return res.status(400).json({ error: 'invalid' })
      return res.status(200).json({ ok: await record({ type: 'action', id, button: ACTIONS[action] }) })
    }
    const url = new URL(req.body?.url)
    if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.port || url.href.length > 1500 || !/^([a-z0-9-]+\.)+[a-z]{2,63}$/i.test(url.hostname) || /\.(local|internal|localhost)$/i.test(url.hostname)) return res.status(400).json({ error: 'invalid' })
    url.hash = ''
    const r = await fetch('https://jisseki.io/api/trpc/matching.problems.draftFromUrl', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ json: { url: url.href } }), signal: AbortSignal.timeout(50000) })
    if (!r.ok) return res.status(502).json({ error: 'upstream' })
    const d = (await r.json()).result?.data?.json
    if (!d) return res.status(502).json({ error: 'upstream' })
    const id = randomUUID()
    const text = (k) => (typeof d[k] === 'string' ? d[k].slice(0, 2000) : '')
    await record({
      type: 'diagnosis', id, url: url.origin + url.pathname,
      industry: text('industry'), employeeRange: text('employeeRange'), targetWorkflow: text('targetWorkflow'),
      rawProblem: text('rawProblem'), currentProcess: text('currentProcess'), desiredOutcome: text('desiredOutcome'),
    })
    return res.status(200).json({
      id,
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
