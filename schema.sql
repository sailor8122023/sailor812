CREATE TABLE IF NOT EXISTS visits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_uuid TEXT NOT NULL,
  path TEXT NOT NULL,
  page_title TEXT,
  lang TEXT,
  is_wechat INTEGER DEFAULT 0,
  referrer TEXT,
  user_agent TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_visits_uuid ON visits(visitor_uuid);
CREATE INDEX IF NOT EXISTS idx_visits_created_at ON visits(created_at DESC);
