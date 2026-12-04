# Phase Reconciliation Ledger

## A. UI
| ID | Deliverable | Status | Evidence |
| --- | --- | --- | --- |
| A1 | SponsorPitch built in home order | Done | `src/components/home/SponsorPitch.tsx`, `src/app/page.tsx` |
| A2 | Outreach built in home order | Done | `src/components/home/Outreach.tsx`, `src/app/page.tsx` |
| A3 | AboutFaq built in home order | Done | `src/components/home/AboutFaq.tsx`, `src/app/page.tsx` |
| A4 | CtaBand built in home order | Done | `src/components/home/CtaBand.tsx`, `src/app/page.tsx` |
| A5 | Subsystems built in home order | Done | `src/components/home/Subsystems.tsx`, `src/app/page.tsx` |
| A6 | No hardcoded hex colors in `src/` | Done | `Navbar.tsx` updated to `bg-bg/85` / `bg-bg/90` |
| A7 | `scripts/check-placeholders` + `check:placeholders` | Done | `scripts/check-placeholders.ts`, `package.json` (`301` placeholders reported) |

## B. SEO
| ID | Deliverable | Status | Evidence |
| --- | --- | --- | --- |
| B1 | `metadataBase` + `title.template` + default description | Done | `src/app/layout.tsx` |
| B2 | Canonical per page | Done | `src/app/**/page.tsx` (all 11 routes) |
| B3 | Open Graph + Twitter cards | Done | `src/app/layout.tsx`, `src/app/opengraph-image.tsx` |
| B4 | `sitemap.ts` (all routes + blog posts) | Done | `src/app/sitemap.ts` |
| B5 | `robots.ts` | Done | `src/app/robots.ts` |
| B6 | `public/.well-known/security.txt` | Done | `public/.well-known/security.txt` |
| B7 | Icon/favicon + manifest + OG image | Done | `src/app/icon.tsx`, `src/app/manifest.ts`, `src/app/opengraph-image.tsx` |
| B8 | `JsonLd` (Organization, WebSite, Article, FAQPage) | Done | `src/components/seo/JsonLd.tsx` |
| B9 | `generateMetadata` for blog posts | Deferred | Blog posts live on `/blog#slug` anchors (no `/blog/[slug]` route yet) |
| B10 | One `h1` per page, alt texts, `lang`, skip-to-content link | Done | `src/app/layout.tsx` (`#main-content`), verified by E2E + SEO |

## C. Security Hardening
| ID | Deliverable | Status | Evidence |
| --- | --- | --- | --- |
| C1 | Security headers, `poweredByHeader: false`, no source maps | Done | `next.config.ts`, `src/proxy.ts` |
| C2 | CSP with nonce, no `unsafe-inline` in `script-src` | Done | `src/proxy.ts` (`'nonce-...' 'strict-dynamic'`) |
| C3 | `src/proxy.ts` guards (Host, URL length, `/xmlrpc.php`, `Retry-After`, limits) | Done | `src/proxy.ts`, verified by `tests/security/security.spec.ts` |
| C4 | Upstash Ratelimit with in-memory fallback | Done | `src/lib/security/rate-limit.ts` |
| C5 | `src/lib/env.ts`, `.env.example`, `.env*` git-ignored | Done | `src/lib/env.ts`, `.env.example`, `.gitignore` |
| C6 | `images.remotePatterns` restricted | Done | `next.config.ts` (`remotePatterns: []`) |
| C7 | `Cache-Control: no-store` on cookie/query/API responses | Done | `src/proxy.ts`, verified by `tests/security/security.spec.ts` |
| C8 | Next.js on latest patched version | Done | `next@16.5.0` (`npm outdated next` empty) |

## D. Validation, API, Errors
| ID | Deliverable | Status | Evidence |
| --- | --- | --- | --- |
| D1 | `src/lib/validation/` Zod schemas | Done | `src/lib/validation/contact.ts`, `src/lib/cookies/schemas.ts`, `src/lib/tracking/schemas.ts` |
| D2 | Helpers (`Content-Type`, size limit, strict keys, control chars, NFC) | Done | `src/lib/validation/helpers.ts` |
| D3 | Dynamic route param allow-list | Deferred | No dynamic `[slug]` routes in `src/app/` |
| D4 | Redirect/URL sanitizer | Done | `sanitizeRedirect` in `src/lib/validation/helpers.ts` |
| D5 | Contact schema shared by `ContactForm` & API | Done | `src/components/contact/ContactForm.tsx` uses `contactSchema` |
| D6 | `/api/contact`: Zod, honeypot, Turnstile, rate limit, Resend | Done | `src/app/api/contact/route.ts` (Turnstile & Resend wired with safe local fallback) |
| D7 | `withSafeHandler` on every route handler | Done | `src/app/api/{contact,consent,prefs,track}/route.ts` |
| D8 | `not-found.tsx`, `error.tsx`, `global-error.tsx`, `loading.tsx` | Done | `src/app/{not-found,error,global-error,loading}.tsx` |
| D9 | Shared accessible form components (`Input`, `Textarea`, `FormField`, `FormMessage`) | Done | `src/components/ui/{Input,Textarea,FormField,FormMessage}.tsx` |
| D10 | No unsafe DOM/eval/fs/SSRF sinks | Done | Verified via scan (`JsonLd.tsx` escaped JSON-LD only) |

## E. Cookies and Tracking
| ID | Deliverable | Status | Evidence |
| --- | --- | --- | --- |
| E1–E16 | Cookie helpers, banner, settings, `/api/consent`, `/api/prefs`, `/privacy`, `/cookies`, `usePreferences`, `ResumeChip`, `useSectionTracking`, `/api/track`, `StatsStore`, Prisma schema/migration (unapplied), retention, `report:sections`, `docs/COOKIES.md` | Done | Verified in Vitest (`67/67`) and E2E (`tests/e2e/cookie-consent.spec.ts`) |

## F. Docs and Ops
| ID | Deliverable | Status | Evidence |
| --- | --- | --- | --- |
| F1 | `docs/SECURITY-ROUTES.md` complete | Done | `docs/SECURITY-ROUTES.md` |
| F2 | `docs/SERVICES.md` | Done | `docs/SERVICES.md` |
| F3 | `docs/DATABASE-GUIDE.md` | Done | `docs/DATABASE-GUIDE.md` |
| F4 | `scripts/check-env.ts` + `check:env` | Done | `scripts/check-env.ts`, `package.json` |
| F5 | `README.md` real | Done | `README.md` |
| F6 | `docs/DEPLOYMENT.md` | Done | `docs/DEPLOYMENT.md` |
| F7 | `docs/LAUNCH-CHECKLIST.md` | Done | `docs/LAUNCH-CHECKLIST.md` |
| F8 | `docs/TEST-PLAN.md` | Done | `docs/TEST-PLAN.md` |
| F9 | `docs/PROJECT-STATUS.md` | Done | `docs/PROJECT-STATUS.md` |

## G. CI/CD and Tooling
| ID | Deliverable | Status | Evidence |
| --- | --- | --- | --- |
| G1 | `.github/workflows/ci.yml` incl. `npm audit --audit-level=high` | Done | `.github/workflows/ci.yml` |
| G2 | `.github/dependabot.yml` | Done | `.github/dependabot.yml` |
| G3 | CodeQL workflow | Done | `.github/workflows/codeql.yml` |
| G4 | Husky + lint-staged | Missing | Requires installing `husky` & `lint-staged` (not in approved package list) |
| G5 | `vitest.config.ts`, `playwright.config.ts`, npm test scripts | Done | `vitest.config.ts`, `playwright.config.ts`, `package.json` |
| G6 | Sentry (skipped if no DSN) | Done | `src/lib/security/sentry.ts` wired into `withSafeHandler` |
| G7 | Analytics (privacy-friendly) | Done | Cookie-less `useSectionTracking` + `/api/track` |
| G8 | `@next/bundle-analyzer` behind `ANALYZE=true` | Missing | Requires installing `@next/bundle-analyzer` (not in approved package list) |
| G9 | `.lighthouserc.json` with budgets | Done | `.lighthouserc.json` |
| G10 | Only home hero image 1 uses `priority` | Done | `Slideshow.tsx` (`priority={index === 0}`) |

## H. Tests
| ID | Deliverable | Status | Evidence |
| --- | --- | --- | --- |
| H1–H2 | Unit & component tests | Done | `67/67` Vitest tests passing |
| H3 | E2E tests incl. cookie consent flows | Done | `144/144` (3x Chromium + Pixel 7, 0 flaky) |
| H4 | Accessibility (`@axe-core/playwright`) | Partial | `19/24` passing (5 mid-fade `color-contrast` hits on reveal animations) |
| H5 | SEO tests | Done | `26/26` passing |
| H6 | Security suite covering all routes + `/api/consent`, `/api/prefs`, `/api/track` | Done | `28/28` passing |
| H7 | Coverage targets (`ui/` 80.97% stmts / 84.61% lines; `validation/` 89.36%; `security/` 79.41%) | Partial | `ui/` & `security/` slightly below 85%/95% after adding `FormField`/`FormMessage`/`sentry.ts` |

## Deferred by Design
- Auth.js + `/admin` protected routes and RBAC.
- Running Prisma migrations against a remote database.
- Live production keys for Resend, Cloudflare Turnstile, Upstash Redis, Sentry, and analytics.

## Manual Steps for Me (In Order)
1. **Accounts & API keys**: Create accounts for PostgreSQL (Supabase/Neon), Upstash Redis, Resend, Cloudflare Turnstile, and Sentry; populate `.env.local` and Vercel env vars, then verify with `npm run check:env`.
2. **Content & media**: Replace all `301` `[...]` placeholders in `src/content/*.ts` and verify `npm run check:placeholders -- --strict` passes.
3. **Database & migrations**: Run `npx prisma generate && npx prisma migrate deploy` against your PostgreSQL `DATABASE_URL`.
4. **DNS & hosting**: Connect repo to Vercel (`main` -> Production, PRs -> Preview), point DNS through Cloudflare (SSL Full Strict + HSTS), and enable GitHub branch protection requiring `CI` & `CodeQL`.
5. **Manual QA**: Test live Resend email delivery, Turnstile challenge, real iOS Safari swipe/layout, NVDA/VoiceOver screen reader pass, and 3G slow-network Hero LCP.
