CREATE TABLE IF NOT EXISTS patreon_deliveries (
  body_sha256 TEXT NOT NULL,
  action TEXT NOT NULL,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (body_sha256, action)
);
