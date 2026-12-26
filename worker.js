export default {
  async fetch(request) {
    const u = new URL(request.url);
    const raw = u.searchParams.get('url');
    if (!raw) return new Response('Falta url', { status: 400 });

    // Reconstruir la URL original decodificándola
    const target = decodeURIComponent(raw);

    const h = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': '*'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: h });

    const b = request.method === 'POST' ? await request.text() : undefined;
    const r = await fetch(target, {
      method: request.method,
      headers: {
        'Content-Type': request.headers.get('content-type') || 'application/json',
        'Authorization': request.headers.get('authorization') || '',
        'User-Agent': 'v-aGo-App/1.0'
      },
      body: b
    });
    const d = await r.text();
    return new Response(d, {
      status: r.status,
      headers: { ...h, 'Content-Type': 'application/json' }
    });
  }
};