-- Patreon webhook bodies already applied, so a replay changes nothing.
--
-- Run by hand in Neon's SQL editor BEFORE deploying the code that writes it.
-- Safe to re-run.

CREATE TABLE IF NOT EXISTS patreon_deliveries (
  body_sha256 TEXT NOT NULL,
  action TEXT NOT NULL,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (body_sha256, action)
);
