---
bootstrapped_at: 2026-12-11T08:35:00+00:00
starter_id: prototyp
starter_name: the accepted prototype page
project_name: dziennik-biegow
language_family: js
package_manager: npm
cwd_strategy: prototype-page
bootstrapper_confidence: best-effort
phase_3_status: ok
audit_command: npm audit --json
---

## Hand-off

Hand-off: `context/foundation/tech-stack.md` (frontmatter and `## Why this stack` there).

## Pre-scaffold verification

Prototype page, no tool. Checked: `context/foundation/prototyp/prototyp.html` has sha256 `3faea972b93b33a02c11966c8ff43f48e9cb14a67f16566937cd2d0f6f6ac8b5`, the sum recorded in `context/foundation/prototyp/akceptacja.md`. Freshness of `@playwright/test` (dev dependency, pinned to 1.65.0 by the hand-off): `npm view @playwright/test time.modified` → 2026-12-11, fresh.

## Scaffold log

**Resolved invocation**: copy of `context/foundation/prototyp/prototyp.html` sha256: 3faea972b93b33a02c11966c8ff43f48e9cb14a67f16566937cd2d0f6f6ac8b5 to `public/index.html` (`cp`, byte for byte; sum checked after the copy)
**Strategy**: prototype-page
**Exit code**: 0
**Files moved**: 0 (nothing was moved; files added beside the page: `package.json`, `package-lock.json`, `playwright.config.mjs`, `scripts/start.mjs`, `scripts/static-server.mjs`, `scripts/lint.mjs`, `test/unit/static-server.test.mjs`, `test/e2e/strona.spec.mjs`, `README.md`)
**Conflicts (.scaffold siblings)**: none
**.gitignore handling**: append-merged (`node_modules/`, `test-results/`, `playwright-report/`)
**Cleanup**: no `.bootstrap-scaffold` used

Commands (`package.json`): `npm start` (local run on PORT/HOST, defaults 4173 and 127.0.0.1), `npm run lint`, `npm test` (`node --test`), `npm run test:ci` (Playwright 1.65.0 in Chromium at 1280×800 and 390×844), `npm run verify` (lint, tests, gitleaks scan of the history). Checked in a fresh clone (without `node_modules`): `npm run verify` exit 0, `npm run test:ci` exit 0 (2 passed). No CI workflow was added.

## Post-scaffold audit

**Tool**: npm audit --json
**Summary**: 0 CRITICAL, 0 HIGH, 0 MODERATE, 0 LOW; direct: 0 (1 prod, 3 dev dependencies in total)

## Hints recorded but not acted on

| Hint | Value |
| --- | --- |
| bootstrapper_confidence | best-effort |
| quality_override | false |
| path_taken | standard |
| self_check_answers | null |
| team_size | solo |
| deployment_target | cloudflare-pages (only a proposal; the infrastructure step chose Cloudflare Workers with static files, see `context/foundation/infrastructure.md`) |
| ci_provider | github-actions |
| ci_default_flow | auto-deploy-on-merge |
| has_auth | false |
| has_payments | false |
| has_realtime | false |
| has_ai | false |
| has_background_jobs | false |
