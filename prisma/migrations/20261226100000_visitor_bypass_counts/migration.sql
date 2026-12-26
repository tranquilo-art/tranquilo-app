-- Items served to, and refused from, requests carrying a valid
-- x-tranquilo-bypass header, so /api/items alerts can say how much of a
-- visitor's volume was the project's own tooling.
--
-- These requests still spend the budget and can be refused; the columns
-- only label them. Both are subsets of the existing totals:
-- bypass_spent <= spent, bypass_denied_cost <= denied_cost.
--
-- Run by hand in Neon's SQL editor BEFORE deploying the code that writes them.
-- Safe to re-run.

ALTER TABLE visitor_fetch_state
  ADD COLUMN IF NOT EXISTS bypass_spent BIGINT NOT NULL DEFAULT 0;

ALTER TABLE items_budget_events
  ADD COLUMN IF NOT EXISTS bypass_denied_cost INTEGER NOT NULL DEFAULT 0;

-- Verify:
--   SELECT ip, spent, bypass_spent FROM visitor_fetch_state
--     WHERE ip LIKE 'items:%' ORDER BY spent DESC LIMIT 10;
--   SELECT day, kind, sum(denied_cost), sum(bypass_denied_cost)
--     FROM items_budget_events GROUP BY 1, 2 ORDER BY 1 DESC, 2;
