CREATE TABLE IF NOT EXISTS staging_inquiries (
  id TEXT PRIMARY KEY,
  submission_key TEXT NOT NULL UNIQUE,
  fingerprint TEXT NOT NULL,
  fields_json TEXT NOT NULL,
  attachment_name TEXT,
  attachment_bytes INTEGER,
  attachment_sha256 TEXT,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE IF NOT EXISTS staging_attachment_chunks (
  inquiry_id TEXT NOT NULL REFERENCES staging_inquiries(id) ON DELETE CASCADE,
  seq INTEGER NOT NULL,
  body_base64 TEXT NOT NULL,
  PRIMARY KEY (inquiry_id, seq)
);

CREATE TABLE IF NOT EXISTS staging_deliveries (
  inquiry_id TEXT NOT NULL REFERENCES staging_inquiries(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('sales', 'receipt')),
  state TEXT NOT NULL DEFAULT 'pending'
    CHECK (state IN ('pending', 'sending', 'accepted', 'failed')),
  first_attempt_at INTEGER,
  attempted_at INTEGER,
  provider_id TEXT,
  PRIMARY KEY (inquiry_id, kind)
);
