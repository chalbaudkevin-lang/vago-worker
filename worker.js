export default {
  async fetch(request) {
    const u = new URL(request.url);
    const t = u.searchParams.get('url');
    if (!t) return new Response('Falta url', { status: 400 });
    const h = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': '*'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: h });
    const b = request.method === 'POST' ? await request.text() : undefined;
    const r = await fetch(t, {
      method: request.method,
      headers: {
        'Content-Type': request.headers.get('content-type') || 'application/json',
        'Authorization': request.headers.get('authorization') || '',
        'User-Agent': 'v-aGo-App/1.0 (https://github.com/chalbaudkevin-lang/v-aGo)' // <-- ESTA LÍNEA ES LA CLAVE
      },
      body: b
    });
    const d = await r.text();
    return new Response(d, { status: r.status, headers: { ...h, 'Content-Type': 'application/json' } });
  }
};