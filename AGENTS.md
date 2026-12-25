# AGENTS.md — AI Assistant Guidelines

This file defines runtime instructions and hard constraints for AI coding agents (Claude Code, Cursor, Copilot, Aider) working on Tranquilo.

---

## 1. Quick Command Reference

Always run local tests before reporting a task as complete:

```bash
# Frontend & Logic Unit Tests
bun run test

# E2E UI Tests (Playwright, real browser)
bun run test:e2e:changed   # Targeted slice mapped from git diff, for iterating
bun run test:e2e           # Full e2e suite (builds first)
bun run test:all           # Build + unit + full e2e

# Code Quality & Formatting
bun run typecheck          # tsc --noEmit
bun run lint               # Biome linter check
bun run lint:fix           # Biome auto-formatter
```

CI runs the full, unmodified e2e suite before merge. Treat a CI failure as a real failure and find its cause; do not re-run until it passes.

The ingestion pipeline's own test suite runs from its own branch/repo.

---

## 2. Non-Negotiable Hard Constraints

When making changes, you MUST strictly adhere to these boundaries:

* **Every merge to `main` deploys to production** (Vercel). Make sure a change is safe live (flags off, env vars set) before it merges.
* **Keep the serverless function count low:**
  * Every file under /api/ becomes its own serverless function. Do NOT add a new top-level /api/ file when an existing function can take the work (for example a new `?shape=` on api/items.ts).
  * Put shared server logic in lib/. Scheduled tasks MUST be added as ?job= entries routed through api/cron/index.ts, with their logic in lib/cron/.
  * Merging functions is not free either: a shared bundle adds its dependencies to every cold start, so measure bundle size before merging two hot paths.
* **ES Modules Only (No CommonJS):**
  * Use import/export everywhere. require() is strictly forbidden.
* **No Bulk External Requests:**
  * Never write scripts or tests that issue unthrottled HTTP requests against partner institution APIs (The Met, Cleveland, Smithsonian, Europeana, Wikimedia). Always test against offline local fixtures.
* **Protect Storage Quotas:**
  * Never run automated browser loops or test scripts against production /img/** endpoints.
* **Protect Analytics Metrics:**
  * Ensure local/automated browser test runs explicitly block or abort requests to cloudflareinsights.com, and stub /api/track.
* **No ORM Client Generation:**
  * Do NOT install or run @prisma/client or prisma generate. Prisma is for database migrations only (bun run db:migrate:dev). Application queries must use raw SQL via @neondatabase/serverless (TypeScript) or psycopg (Python).
* **Never print secrets:** check credential files such as .env.local for variable names only, never for values.

---

## 3. Code Style & Conventions

* **Package Managers:** Use Bun (bun install, bun run, bunx) for JS/TS. Use uv (uv sync --project python) for Python. Never run npm, npx, or pip.
* **TypeScript Best Practices:**
  * File naming: PascalCase.ts for single classes, camelCase.ts for utility functions/modules, types/CamelCase.ts for interfaces/types.
  * DOM Events: Use the on(elem, fn) helper (from src/utils/on.ts) instead of raw addEventListener.
  * HTML Strings: Always use ES6 template literals—never + string concatenation.
  * Explicit Directives: Every @ts-ignore or @ts-expect-error MUST be accompanied by an inline explanatory comment.
* **Database & Data Placement:**
  * config.toml is read at build time only. Deployed serverless functions and browser scripts must NEVER read TOML files directly at request time.
  * sql/*.sql files are run by hand and must stay idempotent (CREATE TABLE IF NOT EXISTS). Every sql/NNN_name.sql has a matching prisma/migrations/ folder; a schema change MUST add both (see sql/README.md).

---

## 4. Git & Commit Hygiene

* **No Internal Ticket References:** This repository is public. Do NOT include internal ticket numbers (TRANQ-, TRA-, CUR-) in commit messages, PR titles or descriptions, branch names, or code comments. Reference GitHub issues using standard #123 syntax where applicable.
* **Version Tag on Every Commit:** Start every commit subject with exactly one of [major], [minor], [patch] or [hotfix], following semver.org against the api/openapi.yaml contract. The version and changelog scripts read these tags.
* **Explicit Git Staging:** Always stage explicit file paths (git add src/components/TranquiloFeed.ts). Never run git add -A or git add ..
