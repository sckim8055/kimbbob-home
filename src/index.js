// kimbbob.xyz Worker
//  - /api/status : 각 서비스가 지금 열리는지 확인해 돌려준다 (30초 캐시)
//  - 나머지      : public/ 의 정적 파일
//
// 서비스 대부분은 노트북에서 Cloudflare 터널로 열린다. 노트북이 꺼져 있거나 서비스를 멈추면 '꺼짐'으로 보인다.

const CHECKS = {
  tsp: 'https://tsp.kimbbob.xyz/',
  stck: 'https://stck.kimbbob.xyz/login',
  sool: 'https://sool.kimbbob.xyz/api/health',          // 화면 서버를 거쳐 API 서버·DB 까지 확인
  recruit: 'https://recruit.kimbbob.xyz/api/health',     // 배포본(Cloudflare Workers) — 노트북과 무관
  'recruit-dev': 'https://recruit-dev.kimbbob.xyz/api/health',
};

async function check(url) {
  const started = Date.now();
  try {
    const r = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(6000), headers: { 'user-agent': 'kimbbob-status/1' } });
    // 터널이 끊기면 Cloudflare 가 502·530 등을 돌려준다
    return { up: r.status < 400, code: r.status, ms: Date.now() - started };
  } catch (e) {
    return { up: false, code: 0, ms: Date.now() - started, error: String(e && e.name || e) };
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/status') {
      const cache = caches.default;
      const key = new Request(url.origin + '/api/status');
      const hit = await cache.match(key);
      if (hit) return hit;
      const ids = Object.keys(CHECKS);
      const results = await Promise.all(ids.map((id) => check(CHECKS[id])));
      const body = { checkedAt: new Date().toISOString(), services: Object.fromEntries(ids.map((id, i) => [id, results[i]])) };
      const res = new Response(JSON.stringify(body), {
        headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=30' },
      });
      ctx.waitUntil(cache.put(key, res.clone()));
      return res;
    }
    return env.ASSETS.fetch(request);
  },
};
