// Drop <script src="/reports/report-tracker.js"></script> into any standalone HTML report
// placed in public/reports/ to get:
// 1. A clean mobile-friendly "Back to Site" button (integrates into .topbar-left if present, or adds a sticky bar)
// 2. Automatic UUID visit logging to /api/visit using the saved localStorage ID

(function () {
  const STORAGE_KEY = 'yw_visitor_uuid';
  const params = new URLSearchParams(window.location.search);
  const urlUid = (params.get('uid') || params.get('uuid') || '').trim().slice(0, 64);
  if (urlUid) localStorage.setItem(STORAGE_KEY, urlUid);
  const uuid = (localStorage.getItem(STORAGE_KEY) || 'direct-report-visitor').trim();

  // Report visit to D1
  try {
    const payload = JSON.stringify({
      visitor_uuid: uuid,
      path: window.location.pathname,
      page_title: document.title || 'HTML Report',
      lang: document.documentElement.lang || 'zh',
      is_wechat: /MicroMessenger/i.test(navigator.userAgent || '') ? 1 : 0,
      referrer: document.referrer || ''
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/visit', new Blob([payload], { type: 'application/json' }));
    } else {
      fetch('/api/visit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload }).catch(() => {});
    }
  } catch (_) {}

  const isDemo = /googl-(us-ta|valuation)\.html$/i.test(window.location.pathname);
  const backHref = isDemo ? '/zh/demos/' : '/zh/articles/';

  // If the report already has a .topbar-left or .topbar-inner, inject a crisp back button seamlessly
  const existingTopbarHost = document.querySelector('.topbar-left') || document.querySelector('.topbar-inner');
  if (existingTopbarHost) {
    const backLink = document.createElement('a');
    backLink.href = backHref;
    backLink.textContent = '← 返回主站';
    backLink.style.cssText =
      'display:inline-flex;align-items:center;height:30px;padding:0 10px;border-radius:6px;border:1px solid var(--border, #e4e4e7);background:var(--bg-subtle, #fafafa);color:var(--text, #09090b);text-decoration:none;font-size:12px;font-weight:600;white-space:nowrap;flex-shrink:0;';
    existingTopbarHost.prepend(backLink);
    return;
  }

  // Otherwise inject minimalist sticky return bar
  const bar = document.createElement('div');
  bar.style.cssText =
    'position:sticky;top:0;z-index:9999;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px;background:rgba(250,250,250,0.92);backdrop-filter:blur(10px);border-bottom:1px solid #e4e4e7;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;font-size:13px;color:#18181b;';
  bar.innerHTML =
    '<a href="' + backHref + '" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none;color:#09090b;font-weight:600;">← 返回 Yang Wang 主站</a>' +
    '<span style="font-size:11px;color:#71717a;">' + (isDemo ? 'Bloomberg BQNT Demo' : 'Standalone HTML Report') + '</span>';
  document.body.prepend(bar);
})();
