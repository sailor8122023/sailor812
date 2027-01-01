interface Env {
  DB: D1Database;
}

interface VisitBody {
  visitor_uuid?: string;
  path?: string;
  page_title?: string;
  lang?: string;
  is_wechat?: number;
  referrer?: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as VisitBody;
    const uuid = String(body.visitor_uuid || '').trim().slice(0, 64);
    const path = String(body.path || '/').trim().slice(0, 256);
    const pageTitle = String(body.page_title || '').trim().slice(0, 200);
    const lang = String(body.lang || '').trim().slice(0, 12);
    const isWechat = body.is_wechat ? 1 : 0;
    const referrer = String(body.referrer || '').trim().slice(0, 256);
    const ua = (context.request.headers.get('user-agent') || '').slice(0, 256);
    const createdAt = new Date().toISOString();

    if (!uuid) {
      return new Response(JSON.stringify({ ok: false, error: 'Missing visitor_uuid' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (context.env.DB) {
      await context.env.DB.prepare(
        `INSERT INTO visits (visitor_uuid, path, page_title, lang, is_wechat, referrer, user_agent, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(uuid, path, pageTitle, lang, isWechat, referrer, ua, createdAt)
        .run();
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid payload' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
