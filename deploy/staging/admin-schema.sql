CREATE TABLE IF NOT EXISTS staging_admin_sessions (
  session_hash TEXT PRIMARY KEY,
  account_tag TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS staging_admin_session_expiration ON staging_admin_sessions(expires_at);

CREATE TABLE IF NOT EXISTS staging_admin_login_attempts (
  ip_hash TEXT PRIMARY KEY,
  window_end INTEGER NOT NULL,
  attempts INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS staging_admin_attempt_expiration ON staging_admin_login_attempts(window_end);

CREATE TABLE IF NOT EXISTS staging_admin_inquiry_state (
  inquiry_id TEXT PRIMARY KEY REFERENCES staging_inquiries(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('pending', 'replied', 'closed')),
  updated_at_ms INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS staging_admin_followups (
  id TEXT PRIMARY KEY,
  inquiry_id TEXT NOT NULL REFERENCES staging_inquiries(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('Email', 'Call', 'Internal')),
  author TEXT NOT NULL DEFAULT 'Admin',
  created_at_ms INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS staging_admin_followups_by_contact
  ON staging_admin_followups(inquiry_id, created_at_ms);
CREATE INDEX IF NOT EXISTS staging_admin_inquiries_by_date
  ON staging_inquiries(created_at DESC, id DESC);
