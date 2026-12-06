# CI Failure Evidence & Fixes

## Step 1: Evidence (Local CI Reproduction)
- `gh` CLI was not installed; reproduced CI locally with `CI=true` and no `.env.local`.
- Command: `npx playwright test tests/e2e tests/a11y tests/seo tests/security --project=chromium --project="Pixel 7" --reporter=list`
- Failure output: `Error: Timed out waiting 180000ms from config.webServer.`
- Prior suite run also showed `5/24` `tests/a11y` failures (`color-contrast` on `/members`, `/sponsors`, `/blog` mid-fade scroll-reveal elements at `domcontentloaded`).

## Step 2–4: Root Causes & Fixes
1. **Duplicate build in `webServer` (`playwright.config.ts`)**: `webServer.command` ran `npm run build && npx next start -p 3100` even when CI had already built the app; changed `CI=true` to run `npx next start -p 3100` directly (`timeout: 120_000`) and limited `projects` in CI to `chromium` + `Pixel 7`.
2. **Mid-fade `color-contrast` in `tests/a11y/a11y.spec.ts`**: Added `test.use({ reducedMotion: "reduce" })` and `waitUntil: "load"` so `axe-core` evaluates settled CSS tokens without mid-animation opacity.
3. **Parallel rate-limit race in `tests/security/security.spec.ts`**: Configured `mode: "serial"` and `--workers=1` in `package.json` so shared in-memory rate-limit counters stay deterministic.
4. **Opaque CI step & Node 20 warning (`.github/workflows/ci.yml`, `.github/workflows/codeql.yml`, `package.json`)**: Split Playwright into 4 steps (`e2e`, `a11y`, `seo`, `security`), added `github` + `html` reporters, `test-results/` artifact upload, `$GITHUB_STEP_SUMMARY`, `timeout-minutes`, `env:` test defaults, `"engines": { "node": ">=22.0.0" }`, and upgraded actions to Node 24 runtimes (`checkout@v5`, `setup-node@v5`, `upload-artifact@v6`).
