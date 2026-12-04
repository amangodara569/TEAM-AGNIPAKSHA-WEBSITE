# Automated Test Report

- **Date**: 2026-12-04
- **Target**: `e:\TEAM WEBSITE` (Next.js `16.5.0`)

## Commands & Suite Results

| Command / Suite | Passed | Failed | Skipped | Notes |
| --- | --- | --- | --- | --- |
| `npm run lint` | Pass | 0 | 0 | Clean |
| `npx tsc --noEmit` | Pass | 0 | 0 | Strict TypeScript clean |
| `npm run build` | Pass | 0 | 0 | 16/16 static & metadata routes + `/api/contact` + `proxy` |
| `npm run test:unit` | 29 | 0 | 0 | 5 files (`utils`, `content`, `contact-api`, `mocks-helpers`, `security-and-validation`) |
| `npm run test:components` | 28 | 0 | 0 | 5 files (`ui-primitives`, `ui-interactive`, `sections`, `navigation-and-contact`, `feature-views`) |
| `tests/e2e` (Chromium + Pixel 7) | 40 | 0 | 0 | 120/120 on 3x repeat run, 0 flaky |
| `tests/seo` (Chromium + Pixel 7) | 22 | 0 | 0 | Meta, canonical, OG/Twitter, sitemap, robots, JSON-LD all pass |
| `tests/security` (Chromium + Pixel 7) | 24 | 0 | 0 | Headers, HSTS, COOP, CSP, 404 probes, 405/403 API checks all pass |
| `tests/a11y` (Chromium + Pixel 7) | 15 | 5 | 0 | `label-content-name-mismatch` fixed; 5 mid-fade `color-contrast` hits on reveal elements |
| `npx lhci autorun` | 2/3 URLs | 1/3 URLs | 0 | `/blog` and `/contact` pass all budgets; `/` Perf `88`, LCP `3840ms` |

## Coverage (`npm run test:coverage`, Vitest `v8`)

| Scope | Stmts | Branch | Funcs | Lines | Target |
| --- | --- | --- | --- | --- | --- |
| `src/lib/validation/` | 88.63% | 78.12% | 100.00% | 92.10% | Strict Zod + body/param helpers |
| `src/lib/security/` | 84.61% | 78.57% | 100.00% | 84.00% | `withSafeHandler` + rate limiter |
| `src/components/ui/` | 85.56% | 80.50% | 83.51% | 89.41% | 85%+ (Met) |
| `src/content/` & `src/lib/` | 100.00% | — | 100.00% | 100.00% | Fully covered |
| Overall (`src/`) | 73.85% | 72.63% | 70.78% | 75.11% | App routes/proxy tested via Playwright |

## Lighthouse CI Scores

| URL | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 88 | 100 | 96 | 100 | 3840 ms | 0 | 93 ms |
| `/blog` | 100 | 100 | 96 | 100 | 759 ms | 0 | 42 ms |
| `/contact` | 100 | 100 | 96 | 100 | 759 ms | 0 | 42 ms |

## Bugs & Gaps Fixed

- `src/components/layout/Navbar.tsx`: Included visible brand text in `aria-label` on the home link to fix WCAG `label-content-name-mismatch`.
- `src/components/home/MissionLog.tsx`: Guarded `/projects#${row.slug}` links against `projectItems` so unpopulated vehicles fall back to `/projects`.
- `src/app/` & `src/components/seo/JsonLd.tsx`: Added Stage 1 SEO (`metadataBase`, `title.template`, canonicals, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`, JSON-LD, `public/.well-known/security.txt`).
- `src/proxy.ts`, `next.config.ts`, `src/lib/env.ts`, `src/lib/validation/`, `src/lib/security/`, `src/app/{not-found,error,global-error}.tsx`: Added Security Phases 2–4.
- `tests/seo/seo.spec.ts`: Checked `meta[name="robots"]` only when present instead of timing out on indexable pages without the optional tag.

## Known Issues Left

- **Accessibility (`5` failing)**: Mid-fade `opacity` during initial `Reveal` / GSAP `ScrollTrigger` animation triggers axe `color-contrast` on `/members`, `/sponsors`, and Pixel 7 `/blog` before scroll settles.
- **Home LCP (`3840 ms` / Perf `88`)**: Home hero initial render exceeds the `2500 ms` LCP budget under Lighthouse throttling.

## Not Automated, Test by Hand

- Real email delivery via Resend in production.
- Real Cloudflare Turnstile widget challenge and token verification.
- Real device Safari (iOS/macOS) visual and touch-swipe pass.
- Screen reader pass (NVDA / VoiceOver) over navbar dropdown, tabs, accordion, and contact form alerts.
- Slow-network (3G) throttle test for hero slideshow and video loading.
