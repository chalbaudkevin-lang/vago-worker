export default {
  async fetch(request) {
    const h = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': '*'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: h });

    let target;
    if (request.method === 'POST') {
      const body = await request.text();
      try { target = JSON.parse(body).url; } catch { target = body; }
    } else {
      const u = new URL(request.url);
      target = u.searchParams.get('url');
    }
    if (!target) return new Response('Falta url', { status: 400 });

    const r = await fetch(target, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'v-aGo-App/1.0'
      }
    });
    const d = await r.text();
    return new Response(d, {
      status: r.status,
      headers: { ...h, 'Content-Type': 'application/json' }
    });
  }
};