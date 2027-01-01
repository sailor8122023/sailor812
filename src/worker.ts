interface D1PreparedStatementLike {
  bind(...values: unknown[]): {
    run(): Promise<unknown>;
    all(): Promise<{ results?: unknown[] }>;
  };
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  DB?: D1DatabaseLike;
  ADMIN_KEY?: string;
}

interface VisitBody {
  visitor_uuid?: string;
  path?: string;
  page_title?: string;
  lang?: string;
  is_wechat?: number;
  referrer?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 1. POST /api/visit — record visitor UUID + page view
    if (url.pathname === '/api/visit' && request.method === 'POST') {
      try {
        const body = (await request.json()) as VisitBody;
        const uuid = String(body.visitor_uuid || '').trim().slice(0, 64);
        const path = String(body.path || '/').trim().slice(0, 256);
        const pageTitle = String(body.page_title || '').trim().slice(0, 200);
        const lang = String(body.lang || '').trim().slice(0, 12);
        const isWechat = body.is_wechat ? 1 : 0;
        const referrer = String(body.referrer || '').trim().slice(0, 256);
        const ua = (request.headers.get('user-agent') || '').slice(0, 256);
        const createdAt = new Date().toISOString();

        if (!uuid) {
          return Response.json({ ok: false, error: 'Missing visitor_uuid' }, { status: 400 });
        }

        if (env.DB) {
          await env.DB.prepare(
            `INSERT INTO visits (visitor_uuid, path, page_title, lang, is_wechat, referrer, user_agent, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
          )
            .bind(uuid, path, pageTitle, lang, isWechat, referrer, ua, createdAt)
            .run();
        }

        return Response.json({ ok: true });
      } catch {
        return Response.json({ ok: false, error: 'Invalid payload' }, { status: 400 });
      }
    }

    // 2. GET /api/admin/visits — query visit logs for /admin/visits
    if (url.pathname === '/api/admin/visits' && request.method === 'GET') {
      const key = (url.searchParams.get('key') || request.headers.get('x-admin-key') || '').trim();
      const expected = (env.ADMIN_KEY || '').trim();

      if (!expected || key !== expected) {
        return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
      }

      if (!env.DB) {
        return Response.json(
          { ok: false, error: 'D1 database binding DB is not configured yet' },
          { status: 500 }
        );
      }

      const filterUuid = (url.searchParams.get('uuid') || '').trim();
      const limit = Math.min(Math.max(parseInt(url.searchParams.get('limit') || '200', 10) || 200, 1), 1000);

      const rowsQuery = filterUuid
        ? env.DB.prepare(
            `SELECT id, visitor_uuid, path, page_title, lang, is_wechat, referrer, created_at
             FROM visits WHERE visitor_uuid LIKE ? ORDER BY id DESC LIMIT ?`
          ).bind(`%${filterUuid}%`, limit)
        : env.DB.prepare(
            `SELECT id, visitor_uuid, path, page_title, lang, is_wechat, referrer, created_at
             FROM visits ORDER BY id DESC LIMIT ?`
          ).bind(limit);

      const summaryQuery = env.DB.prepare(
        `SELECT visitor_uuid, COUNT(*) AS visits_count, MAX(created_at) AS last_seen
         FROM visits GROUP BY visitor_uuid ORDER BY last_seen DESC LIMIT 100`
      ).bind();

      const [rows, summary] = await Promise.all([rowsQuery.all(), summaryQuery.all()]);

      return Response.json(
        {
          ok: true,
          visits: rows.results || [],
          summary: summary.results || []
        },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    // 3. Serve static Astro site & HTML reports
    return env.ASSETS.fetch(request);
  }
};
