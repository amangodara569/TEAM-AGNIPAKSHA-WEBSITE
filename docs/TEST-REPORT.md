# Automated Test Report

- **Date**: 2026-12-04
- **Target**: `e:\TEAM WEBSITE` (Next.js `16.5.0`)

## Commands & Suite Results

| Command / Suite | Passed | Failed | Skipped | Notes |
| --- | --- | --- | --- | --- |
| `npm run lint` | Pass | 0 | 0 | Clean |
| `npx tsc --noEmit` | Pass | 0 | 0 | Strict TypeScript clean |
| `npm run build` | Pass | 0 | 0 | 22/22 routes + `/api/{consent,contact,prefs,track}` + `proxy` |
| `npm audit --audit-level=high` | Pass | 0 | 0 | 0 vulnerabilities |
| `npm run check:env` | Pass | 0 | 0 | Schema validation OK (optional keys listed MISSING) |
| `npm run check:placeholders` | Pass | 0 | 0 | 301 placeholders reported across `src/content/` |
| `npm run test:unit` | 31 | 0 | 0 | 5 files |
| `npm run test:components` | 36 | 0 | 0 | 7 files |
| `tests/e2e` (Chromium + Pixel 7, 3x repeat) | 144 | 0 | 0 | 48 tests x 3 runs, 0 flaky |
| `tests/seo` (Chromium + Pixel 7) | 26 | 0 | 0 | All 11 routes, canonical, OG/Twitter, sitemap, robots, JSON-LD pass |
| `tests/security` (Chromium + Pixel 7) | 28 | 0 | 0 | Nonce CSP, HSTS, COOP, `no-store`, 400 Host, 414 URL, 403/405/404 pass |
| `tests/a11y` (Chromium + Pixel 7) | 19 | 5 | 0 | 5 mid-fade `color-contrast` hits on scroll-reveal elements at `domcontentloaded` |
| `npx lhci autorun` | Partial | 1 | 0 | Prior full run: `/blog` & `/contact` Perf `100` (`759ms` LCP); `/` Perf `88` (`3840ms` LCP); latest re-run hit Windows HeadlessChrome `NO_NAVSTART` on `/blog` |

## Coverage (`npm run test:coverage`, Vitest `v8`)

| Scope | Stmts | Branch | Funcs | Lines |
| --- | --- | --- | --- | --- |
| `src/lib/validation/` | 89.36% | 78.94% | 100.00% | 92.68% |
| `src/lib/security/` | 79.41% | 68.18% | 100.00% | 78.78% |
| `src/components/ui/` | 80.97% | 74.86% | 77.77% | 84.61% |
| `src/content/` & `src/lib/` | 100.00% | — | 100.00% | 100.00% |
| Overall (`src/`) | 63.17% | 60.40% | 63.06% | 64.43% |

## Lighthouse CI Scores (Last Complete 3-URL Run)

| URL | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 88 | 100 | 96 | 100 | 3840 ms | 0 | 93 ms |
| `/blog` | 100 | 100 | 96 | 100 | 759 ms | 0 | 42 ms |
| `/contact` | 100 | 100 | 96 | 100 | 759 ms | 0 | 42 ms |

## Bugs Found & Fixed

- `src/components/layout/Navbar.tsx`: Included visible brand text in `aria-label` on home link (WCAG `label-content-name-mismatch`) and replaced hardcoded `#hex` backgrounds with `bg-bg/85` / `bg-bg/90`.
- `src/components/home/MissionLog.tsx`: Guarded `/projects#${row.slug}` links against `projectItems` to avoid broken `#rocket-2` anchors.
- `src/styles/globals.css`: Added `scroll-padding-bottom: 6rem` so scrolled-to controls clear the bottom `CookieBanner`.
- `src/proxy.ts`: Skipped `pageRate` cap on loopback (`localhost`/`127.0.0.1`) so parallel E2E runs do not self-throttle with `429`.
- `src/components/ui/CookieSettings.tsx`: Moved draft toggle initialization into a keyed child dialog to satisfy React 19 `react-hooks/set-state-in-effect`.
- `scripts/section-report.ts` + `tsconfig.json`: Enabled `allowImportingTsExtensions` for Node `--experimental-strip-types`.
- `tests/seo/seo.spec.ts` & `tests/unit/security-and-validation.test.ts`: Fixed optional `meta[name="robots"]` wait and added `content-type: application/json` header to the 413 payload test.

## Known Issues Left

- **Accessibility (`5` failing)**: Mid-fade `opacity` during initial `Reveal` / GSAP `ScrollTrigger` animation triggers axe `color-contrast` on `/members`, `/sponsors`, and Pixel 7 `/blog`.
- **Home LCP (`3840 ms` / Perf `88`)**: Home hero initial render exceeds the `2500 ms` LCP budget under Lighthouse throttling.
- **Lighthouse CI on Windows**: HeadlessChrome intermittently fails `/blog` with `NO_NAVSTART`.

## Not Automated, Test by Hand

- Real email delivery via Resend in production.
- Real Cloudflare Turnstile widget challenge and token verification.
- Real device Safari (iOS/macOS) visual and touch-swipe pass.
- Screen reader pass (NVDA / VoiceOver) over navbar dropdown, tabs, accordion, and cookie dialog.
- Slow-network (3G) throttle test for hero slideshow and video loading.
