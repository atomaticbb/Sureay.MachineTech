CREATE TABLE IF NOT EXISTS staging_catalog_downloads (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  product_id TEXT,
  ip_address TEXT,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX IF NOT EXISTS staging_catalog_downloads_email ON staging_catalog_downloads(email);
CREATE INDEX IF NOT EXISTS staging_catalog_downloads_created ON staging_catalog_downloads(created_at);

CREATE TABLE IF NOT EXISTS staging_catalog_rate_limits (
  ip_address TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL,
  reset_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS staging_catalog_rate_limits_expiry ON staging_catalog_rate_limits(reset_at);
