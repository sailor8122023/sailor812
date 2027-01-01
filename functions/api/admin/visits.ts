interface Env {
  DB: D1Database;
  ADMIN_KEY?: string;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const url = new URL(context.request.url);
  const key = (url.searchParams.get('key') || context.request.headers.get('x-admin-key') || '').trim();
  const expected = (context.env.ADMIN_KEY || '').trim();

  if (!expected || key !== expected) {
    return new Response(JSON.stringify({ ok: false, error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  if (!context.env.DB) {
    return new Response(JSON.stringify({ ok: false, error: 'D1 database binding DB is not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const filterUuid = (url.searchParams.get('uuid') || '').trim();
  const limit = Math.min(Math.max(parseInt(url.searchParams.get('limit') || '200', 10) || 200, 1), 1000);

  const query = filterUuid
    ? context.env.DB.prepare(
        `SELECT id, visitor_uuid, path, page_title, lang, is_wechat, referrer, created_at
         FROM visits WHERE visitor_uuid LIKE ? ORDER BY id DESC LIMIT ?`
      ).bind(`%${filterUuid}%`, limit)
    : context.env.DB.prepare(
        `SELECT id, visitor_uuid, path, page_title, lang, is_wechat, referrer, created_at
         FROM visits ORDER BY id DESC LIMIT ?`
      ).bind(limit);

  const summaryQuery = context.env.DB.prepare(
    `SELECT visitor_uuid, COUNT(*) AS visits_count, MAX(created_at) AS last_seen
     FROM visits GROUP BY visitor_uuid ORDER BY last_seen DESC LIMIT 100`
  );

  const [rows, summary] = await Promise.all([query.all(), summaryQuery.all()]);

  return new Response(
    JSON.stringify({
      ok: true,
      visits: rows.results || [],
      summary: summary.results || []
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      }
    }
  );
};
