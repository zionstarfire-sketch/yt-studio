// Cloudflare Pages Function for the promotion pack: /api/hit, /api/ref, /api/stats.
// Needs a KV namespace bound as PROMO (Pages project → Settings → Bindings → KV namespace, variable name PROMO)
// and, for /api/stats, a secret environment variable STATS_KEY. See web/README.md → "Going live".
//
// Stored: anonymous counters only. No cookies, no IP addresses, no emails. Each counter is a KV key whose
// value (and metadata.n) is a number, so /api/stats can read them all with one list call.
//   hit:<source>|<medium>|<campaign>   first visits by tracked link
//   rv:<CODE>                          devices that opened an invite link with ?ref=CODE
//   rj:<CODE>                          classmates who joined (waitlist or first quiz) through CODE
//   rd:<DEVICE>                        marker: this device has already counted for someone (de-duplication)
// KV is eventually consistent and has no atomic increment: two hits in the same second can count as one.
// Fine for promotion stats; don't use these numbers for anything that needs to be exact.

const CODE = /^[A-HJ-NP-Z2-9]{8}$/;
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
});
const tag = (v, d) => (typeof v === 'string' && v.trim() ? v.trim().toLowerCase().replace(/[^a-z0-9._-]+/g, '-').slice(0, 60) : d);

async function bump(kv, key) {
  const n = (parseInt((await kv.get(key)) || '0', 10) || 0) + 1;
  await kv.put(key, String(n), { metadata: { n } });
  return n;
}
async function body(request) {
  const t = await request.text();
  if (t.length > 2000) return null;
  try { return JSON.parse(t); } catch { return null; }
}

export async function onRequest({ request, env, params }) {
  const kv = env.PROMO;
  const route = (params.path || []).join('/');
  const url = new URL(request.url);
  if (!kv) return json({ error: 'counting is not configured (no PROMO KV binding)' }, 503);

  // POST /api/hit {first?, source?, medium?, campaign?, ref?}: one anonymous first-visit count
  if (route === 'hit' && request.method === 'POST') {
    const b = await body(request);
    if (!b) return json({ error: 'bad request' }, 400);
    if (b.first) {
      const key = `hit:${tag(b.source, b.ref ? 'invite' : 'direct')}|${tag(b.medium, '-')}|${tag(b.campaign, '-')}`;
      await bump(kv, key);
    }
    if (typeof b.ref === 'string' && CODE.test(b.ref)) await bump(kv, `rv:${b.ref}`);
    return json({ ok: true });
  }

  // POST /api/ref {code, device, via}: a device invited by `code` joined the waitlist or finished its first quiz
  if (route === 'ref' && request.method === 'POST') {
    const b = await body(request);
    if (!b || !CODE.test(b.code || '') || !CODE.test(b.device || '') || b.code === b.device) return json({ error: 'bad request' }, 400);
    const seen = `rd:${b.device}`;
    if (await kv.get(seen)) return json({ ok: true, counted: false });
    await kv.put(seen, b.code, { metadata: { via: b.via === 'waitlist' ? 'waitlist' : 'quiz' } });
    const joins = await bump(kv, `rj:${b.code}`);
    return json({ ok: true, counted: true, joins });
  }

  // GET /api/ref?code=CODE: how many classmates joined / opened the link (for the invite panel)
  if (route === 'ref' && request.method === 'GET') {
    const code = (url.searchParams.get('code') || '').toUpperCase();
    if (!CODE.test(code)) return json({ error: 'bad code' }, 400);
    const [j, v] = await Promise.all([kv.get(`rj:${code}`), kv.get(`rv:${code}`)]);
    return json({ code, joins: parseInt(j || '0', 10) || 0, visits: parseInt(v || '0', 10) || 0 });
  }

  // GET /api/stats?key=STATS_KEY: all counters, for the owner's /stats page
  if (route === 'stats' && request.method === 'GET') {
    if (!env.STATS_KEY || url.searchParams.get('key') !== env.STATS_KEY) return json({ error: 'wrong or missing key' }, 403);
    const out = { hits: {}, refVisits: {}, refJoins: {}, devicesCounted: 0 };
    for (const [prefix, dest] of [['hit:', 'hits'], ['rv:', 'refVisits'], ['rj:', 'refJoins'], ['rd:', null]]) {
      let cursor;
      do {
        const page = await kv.list({ prefix, cursor });
        for (const k of page.keys) {
          if (!dest) { out.devicesCounted++; continue; }
          out[dest][k.name.slice(prefix.length)] = (k.metadata && k.metadata.n) || 0;
        }
        cursor = page.list_complete ? undefined : page.cursor;
      } while (cursor);
    }
    return json(out);
  }

  return json({ error: 'not found' }, 404);
}
