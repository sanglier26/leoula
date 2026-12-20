// leoula-sync — Cloudflare Worker storing one progress profile per sync code.
// GET  /p/<CODE>  → stored profile (or null)
// POST /p/<CODE>  → merges the posted profile with the stored one, stores and returns the result
// Needs a KV namespace bound as SYNC.

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};
const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

// Newer of two review records: last change time t, then more answers.
function newer(x, y) {
  if (!x) return y;
  if (!y) return x;
  const tx = x.t || 0, ty = y.t || 0;
  if (tx !== ty) return tx > ty ? x : y;
  return (x.c || 0) + (x.x || 0) >= (y.c || 0) + (y.x || 0) ? x : y;
}

// Same merge as in the app (src/index.html).
function merge(A, B) {
  A = A || {}; B = B || {};
  const out = { v: 1, voc: {}, w: {}, days: {}, best: {} };
  const keys = o => Object.keys(o || {});
  for (const k of new Set([...keys(A.voc), ...keys(B.voc)])) {
    const a = A.voc && A.voc[k], b = B.voc && B.voc[k];
    if (!a || !b) { out.voc[k] = a || b; continue; }
    const m = { a: newer(a.a, b.a), p: newer(a.p, b.p), i: Math.min(a.i || b.i || 0, b.i || a.i || 0) };
    if (a.k || b.k) m.k = 1;
    out.voc[k] = m;
  }
  for (const k of new Set([...keys(A.w), ...keys(B.w)])) {
    const a = A.w && A.w[k], b = B.w && B.w[k];
    out.w[k] = !a ? b : !b ? a : ((a.l || 0) >= (b.l || 0) ? a : b);
  }
  for (const k of new Set([...keys(A.days), ...keys(B.days)])) {
    const a = (A.days && A.days[k]) || {}, b = (B.days && B.days[k]) || {};
    out.days[k] = { n: Math.max(a.n || 0, b.n || 0), ok: Math.max(a.ok || 0, b.ok || 0), nw: Math.max(a.nw || 0, b.nw || 0) };
  }
  for (const k of new Set([...keys(A.best), ...keys(B.best)])) {
    out.best[k] = Math.max((A.best && A.best[k]) || 0, (B.best && B.best[k]) || 0);
  }
  out.u = Date.now();
  return out;
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(req.url);
    const m = url.pathname.match(/^\/p\/([A-Za-z0-9_-]{6,64})$/);
    if (!m) return json({ ok: true, app: 'leoula-sync' });
    const key = 'p:' + m[1].toUpperCase();
    if (req.method === 'GET') {
      const v = await env.SYNC.get(key);
      return new Response(v || 'null', { headers: { ...CORS, 'Content-Type': 'application/json' } });
    }
    if (req.method === 'POST') {
      const text = await req.text();
      if (text.length > 5e6) return json({ error: 'too large' }, 413);
      let body;
      try { body = JSON.parse(text); } catch { return json({ error: 'bad json' }, 400); }
      const stored = JSON.parse((await env.SYNC.get(key)) || 'null');
      const merged = merge(stored, body);
      await env.SYNC.put(key, JSON.stringify(merged));
      return json(merged);
    }
    return json({ error: 'method not allowed' }, 405);
  },
};
