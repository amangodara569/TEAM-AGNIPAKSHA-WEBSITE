# Launch-Readiness & Integration Status

- **Audit Date**: 2026-12-12
- **Target**: Team Agnipaksha Website (`next@16.5.0`, `next@16.5.1` patch available)
- **Verification Mode**: `CI=true`, `.env.local` temporarily removed during all command runs and restored immediately after.

## 1. CRITICAL

- **Credential rotation required before launch**: Working-tree scan found git-ignored `.env.local` containing `RESEND_API_KEY` (line 5) and `UPSTASH_REDIS_REST_TOKEN` (line 15) which were pasted in chat / previously placed in `.env.example` before moving to `.env.local`. Git history (`git log --all -G`) and tracked files contain **0 leaked secrets**, and `.env.example` is clean. **Action**: Rotate both `RESEND_API_KEY` and `UPSTASH_REDIS_REST_TOKEN` in your provider dashboards before production launch.
- **Failing build / failing security tests**: **None** (`npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm run test:security` `28/28` all passed).

## 2. Scoreboard

| Category | Done | Partial | Missing | Deferred | Needs manual check | Total |
| --- | --- | --- | --- | --- | --- | --- |
| 1. Pages and UI | 5 | 0 | 0 | 0 | 0 | 5 |
| 2. Content | 0 | 2 | 2 | 0 | 0 | 4 |
| 3. SEO | 9 | 0 | 0 | 0 | 0 | 9 |
| 4. Performance and mobile | 7 | 0 | 1 | 0 | 1 | 9 |
| 5. Security | 11 | 1 | 0 | 1 | 0 | 13 |
| 6. Cookies and tracking | 9 | 1 | 0 | 0 | 0 | 10 |
| 7. External services | 1 | 3 | 0 | 1 | 2 | 7 |
| 8. Database | 2 | 0 | 1 | 0 | 2 | 5 |
| 9. Auth and admin | 0 | 0 | 0 | 3 | 0 | 3 |
| 10. Testing and CI/CD | 5 | 3 | 1 | 0 | 0 | 9 |
| 11. Deployment readiness | 2 | 1 | 2 | 0 | 2 | 7 |
| 12. Accessibility and legal | 5 | 1 | 0 | 0 | 0 | 6 |
| 13. Docs | 4 | 3 | 0 | 0 | 0 | 7 |
| **Total** | **60** | **15** | **7** | **5** | **7** | **94** |

### Category Details

#### 1. Pages and UI
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| All 11 routes built | Done | `src/app/**/page.tsx`, `next build` (`22/22`) | `/`, `/blog`, `/contact`, `/cookies`, `/members`, `/privacy`, `/projects{,/engines,/motors,/payload}`, `/sponsors` |
| Error fallbacks | Done | `src/app/not-found.tsx`, `error.tsx`, `global-error.tsx` | Branded UI fallbacks, no stack traces |
| Loading state | Done | `src/app/loading.tsx` | `hero-min-h` prevents footer CLS |
| No hardcoded design in sections | Done | `grep` scan of `src/` | Hex/style only in OG/icon/manifest and `aspectRatio`/`delay` |
| Internal routes linked | Done | `tests/e2e/routes-and-nav.spec.ts` | Crawler confirms zero 404s or missing `#id` |

#### 2. Content
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| Copy placeholders | Missing | `npm run check:placeholders` | `301` `[...]` strings across 6 content files |
| Real photography/logos | Missing | `src/components/ui/ImagePlaceholder.tsx` | Placeholder boxes; no photo assets in `public/` |
| Video asset & poster | Partial | `public/videos/engine-test.mp4` (`8.9 MB`) | Video file exists; `posterSrc` not set |
| Icon / OG / manifest art | Partial | `src/app/icon.tsx`, `opengraph-image.tsx` | Typographic placeholders, not final team crest |

#### 3. SEO
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| `metadataBase` & title template | Done | `src/app/layout.tsx` | Uses `getEnv().NEXT_PUBLIC_SITE_URL` |
| Canonical URLs | Done | `src/app/**/page.tsx`, `tests/seo/seo.spec.ts` | Verified across all 11 routes |
| Open Graph & Twitter cards | Done | `src/app/layout.tsx`, `opengraph-image.tsx` | Verified by `tests/seo/seo.spec.ts` |
| Sitemap & Robots | Done | `src/app/sitemap.ts`, `src/app/robots.ts` | Lists all 11 routes + 7 blog anchors |
| JSON-LD schemas | Done | `src/components/seo/JsonLd.tsx` | Organization, WebSite, Article, FAQPage |
| Security contact file | Done | `public/.well-known/security.txt` | Valid contact, language, and 2027 expiry |
| Manifest & icons | Done | `src/app/manifest.ts`, `src/app/icon.tsx` | Served at `/manifest.webmanifest` and `/icon` |
| One `h1` per page | Done | `tests/e2e/routes-and-nav.spec.ts` | Enforced on all 11 routes |

#### 4. Performance and Mobile
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| `priority` only on hero | Done | `src/components/ui/Slideshow.tsx` | Only Hero slide 0 sets `priority` |
| `next/image` responsive `sizes` | Done | `src/components/ui/ImagePlaceholder.tsx` | Parameterized `sizes` across cards and grids |
| Lazy video + tap-to-play | Done | `src/components/ui/OptimizedVideo.tsx` | `preload="none"`, IO pause, mobile tap gate |
| Self-hosted `next/font` | Done | `src/app/layout.tsx` | `Michroma` + `Barlow` (`swap`, Latin subset) |
| Bundle chunks & split | Done | `.next/static/chunks/*.js` (`1132.5 KB`) | Top 5: `229`, `167.4`, `142.3`, `120.8`, `110` KB |
| Bundle analyzer config | Missing | `package.json`, `next.config.ts` | `@next/bundle-analyzer` not installed |
| Lighthouse mobile scores | Done | `docs/MOBILE-AUDIT.md` | `/` Perf `100`, `/blog` `95`, `/contact` `100`, `CLS 0` |
| Playwright `Pixel 7` mobile | Done | `npm run test:mobile` | `23/23` mobile checks pass (`320–412px`) |
| Local `iPhone 14` WebKit | Needs manual check | `docs/TEST-REPORT.md` | Host missing `libicu74`/`libjpeg-turbo8` WebKit deps |

#### 5. Security
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| Nonce CSP | Done | `src/proxy.ts` (`'nonce-...' 'strict-dynamic'`) | Per-request cryptographic nonce, no script `unsafe-inline` |
| Security headers | Done | `src/proxy.ts`, `next.config.ts` | HSTS, COOP, `nosniff`, `DENY`, Referrer, Permissions |
| Powered-by & source maps off | Done | `next.config.ts` | `poweredByHeader: false`, `productionBrowserSourceMaps: false` |
| Proxy edge guards | Done | `src/proxy.ts` | Host allow-list, 2048 URL cap, probes, Origin |
| Rate limiting | Done | `src/lib/security/rate-limit.ts`, `src/proxy.ts` | Upstash sliding window + 800ms offline fallback |
| Zod on all API inputs | Done | `src/lib/validation/`, `cookies/schemas.ts`, `tracking/schemas.ts` | Strict schemas + `parseBody` byte caps |
| Route param allow-lists | Deferred | `src/app/` | No dynamic `[slug]` routes exist yet |
| Redirect sanitizer | Done | `src/lib/validation/helpers.ts` (`sanitizeRedirect`) | Unit tested against open redirects |
| Safe error wrapper | Done | `src/lib/security/handler.ts` (`withSafeHandler`) | Used by all 4 `/api/*` routes |
| Zero dangerous DOM/eval sinks | Done | `grep` scan across `src/` | Zero `dangerouslySetInnerHTML`, `eval`, or `innerHTML` |
| Env validation | Partial | `src/lib/env.ts` | Missing `DATABASE_URL` and `SENTRY_DSN` fields |
| Cookie attributes | Done | `src/lib/cookies/server.ts` | `SameSite=Lax`, `Path=/`, `Secure` in prod |
| Gitignore hygiene | Done | `.gitignore` | Ignores `.env*`, `.next`, `coverage`, `playwright-report`, `test-results` |

#### 6. Cookies and Tracking
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| Consent banner & dialog | Done | `CookieBanner.tsx`, `CookieSettingsDialog.tsx` | Equal-weight buttons, focus trap, Escape close |
| `/api/consent` & `/api/prefs` | Done | `src/app/api/{consent,prefs}/route.ts` | Zod-validated, clears `site_prefs` when withdrawn |
| `/api/track` | Done | `src/app/api/track/route.ts` | Bot UA skip, 2 KB cap, no PII |
| `usePreferences` & `ResumeChip` | Done | `PreferencesProvider.tsx`, `ResumeChip.tsx` | SSR-hydrated without banner flash |
| Section tracking hook | Done | `src/hooks/useSectionTracking.ts` | IO dwell <= 60s, `sendBeacon` on hide |
| `Sec-GPC` & `DNT` handling | Done | `src/lib/cookies/server.ts`, `client.ts` | Defaults to reject-all when signal active |
| Privacy & Cookie pages | Partial | `src/app/privacy/page.tsx`, `cookies/page.tsx` | Contain `[Company name]` and `[Contact email]` |
| Data retention helper | Done | `src/lib/tracking/store.ts` | `deleteOlderThan(400)` + Redis 400-day TTL |
| `StatsStore` selection | Done | `src/lib/tracking/store.ts` | `DatabaseStore` -> `RedisStore` -> `DevStore` |
| Section report script | Done | `scripts/section-report.ts` | Prints 7-day and 30-day top sections |

#### 7. External Services
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| Resend (`/api/contact`) | Needs manual check | `src/app/api/contact/route.ts`, `.env.example`, `env.ts` | SDK wired + mocked tests pass; custom domain & rotated key needed |
| Cloudflare Turnstile | Partial | `src/app/api/contact/route.ts` | Server verify wired; client widget & CSP missing |
| Upstash Redis | Needs manual check | `src/lib/redis.ts`, `rate-limit.ts`, `store.ts` | Wired + mocked tests pass; rotate token & verify prod |
| Sentry error reporting | Partial | `src/lib/security/sentry.ts` | Console stub only; `@sentry/nextjs` & env vars missing |
| Analytics (first-party) | Done | `useSectionTracking.ts`, `/api/track` | Cookie-less aggregate views; no third-party tracker |
| Database (Prisma/Postgres) | Partial | `prisma/schema.prisma`, `store.ts` | `@prisma/client` not installed; `DATABASE_URL` missing in env |
| Media CDN (Cloudinary/R2) | Deferred | `next.config.ts` (`remotePatterns: []`) | Deferred until real team media is uploaded |

#### 8. Database
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| Prisma schema | Done | `prisma/schema.prisma` | Defines `SectionStat` with daily unique index |
| Initial SQL migration | Done | `prisma/migrations/0001_section_stats/migration.sql` | Written and ready for Postgres deploy |
| Migrations applied | Needs manual check | — | Cannot verify without `DATABASE_URL` and Postgres DB |
| Seed script | Missing | `prisma/` | No `prisma/seed.ts` file present |
| Automated backups | Needs manual check | `docs/DATABASE-GUIDE.md` | Depends on Supabase/Neon host plan configuration |

#### 9. Auth and Admin
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| Auth.js setup | Deferred | `designs/stack.md` | Deferred to Phase 2 admin milestone |
| `/admin` protected routes | Deferred | `src/app/` | No `/admin` routes built yet |
| Role-based access checks | Deferred | `src/app/` | No RBAC checks required yet |

#### 10. Testing and CI/CD
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| Vitest unit + component | Done | `npm run test:coverage` (`70/70`) | `39` unit + `31` component pass |
| Playwright E2E/a11y/SEO/sec/mobile | Done | `CI=true` suite runs | E2E `48`, a11y `24`, SEO `26`, sec `28`, mobile `23` |
| Coverage vs targets | Partial | `coverage/coverage-summary.json` | Overall `62.7%` (<80%), `ui/` `80.45%` (<85%), `validation/` `89.36%`, `security/` `72.22%` |
| GitHub Actions workflows | Done | `.github/workflows/ci.yml`, `codeql.yml` | Includes lint, tsc, audit, coverage, all Playwright, LHCI |
| Dependabot | Done | `.github/dependabot.yml` | Weekly npm and GitHub Actions updates |
| Husky + lint-staged | Missing | `.husky/` absent, `package.json` | No local pre-commit git hook installed |
| Lighthouse CI config | Done | `.lighthouserc.json` | Budgets configured (`90` perf, `95` others, non-blocking) |
| Latest GitHub CI runs | Partial | `gh run list --limit 5` | Latest CodeQL/CI pass; prior `next` bump CI failed |
| Next.js patch currency | Partial | `npm outdated next` | On `16.5.0`; `16.5.1` patch available |

#### 11. Deployment Readiness
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| Hosting config (`vercel.json`) | Missing | Repo root | No `vercel.json` (uses default Vercel Next.js config) |
| Build output mode | Done | `next build` | `22/22` static + dynamic SSR + `proxy` |
| Env variable parity | Partial | `src/lib/env.ts`, `.env.example` | `DATABASE_URL` & `SENTRY_DSN` missing from `env.ts`/`.env.example` |
| Custom domain & SSL | Needs manual check | `docs/DEPLOYMENT.md` | Cloudflare DNS + Full (Strict) SSL not configured |
| Function region setting | Missing | No `vercel.json` | No region pinned near Indian/target users |
| Preview vs Production envs | Needs manual check | `docs/DEPLOYMENT.md` | `NEXT_PUBLIC_SITE_URL` must match Preview/Prod host |
| Deployment & launch docs | Done | `docs/DEPLOYMENT.md`, `docs/LAUNCH-CHECKLIST.md` | Concise checklists present |

#### 12. Accessibility and Legal
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| Focus styles | Done | `src/styles/globals.css` | `2px` `--accent` `:focus-visible` ring |
| ARIA semantics | Done | `npm run test:a11y` (`24/24`) | Zero serious or critical axe violations |
| Keyboard flows | Done | `Navbar`, `Slideshow`, `Tabs`, `Accordion`, `CookieSettings`, `MemberCard` | `Tab`, `Escape`, arrows, `Enter`/`Space` verified |
| Reduced motion & Save-Data | Done | `PreferencesProvider.tsx`, `useMobileHints.ts` | Honored across `Reveal`, `Marquee`, `Slideshow`, `OptimizedVideo` |
| Contrast ratio | Done | `npm run test:a11y` (`24/24`) | `--text-muted` `0.76` passes AA across routes |
| Legal pages complete | Partial | `src/app/privacy/page.tsx`, `cookies/page.tsx` | Placeholder `[Company name]` and `[Contact email]` remain |

#### 13. Docs
| Item | Status | Evidence | Note |
| --- | --- | --- | --- |
| `README.md` | Partial | `README.md` | Missing `test:mobile` script and `.env.local` setup |
| `docs/SERVICES.md` | Partial | `docs/SERVICES.md` | Does not document `RedisStore` or missing Turnstile widget |
| `docs/DATABASE-GUIDE.md` | Done | `docs/DATABASE-GUIDE.md` | Documents `SectionStat` schema and deploy commands |
| `docs/SECURITY-ROUTES.md` | Partial | `docs/SECURITY-ROUTES.md` | Header notes stale `proxy.ts` missing despite `proxy.ts` existing |
| `docs/COOKIES.md` | Done | `docs/COOKIES.md` | Matches `site_consent`, `site_prefs`, and `/api/track` |
| `docs/TEST-REPORT.md` | Done | `docs/TEST-REPORT.md` | Updated 2026-12-12 with mobile & CI counts |
| `docs/MOBILE-AUDIT.md` | Done | `docs/MOBILE-AUDIT.md` | Complete before/after ledger, LH scores, and manual list |

## 3. Left for the Agent to Build or Fix (Ordered by Risk)

1. **Render Cloudflare Turnstile widget & allow CSP origins** (`src/components/contact/ContactForm.tsx`, `src/proxy.ts`, `tests/components/navigation-and-contact.test.tsx`) — Render the Turnstile widget when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set, attach `turnstileToken` on submit, and allow `https://challenges.cloudflare.com` in `proxy.ts` `script-src`/`frame-src`/`connect-src`. Size: **M**.
2. **Sync `env.ts` and `.env.example` with all read env vars** (`src/lib/env.ts`, `.env.example`, `tests/unit/utils.test.ts`) — Add optional `DATABASE_URL`, `SENTRY_DSN`, and `NEXT_PUBLIC_SENTRY_DSN` to `envSchema`/`getEnv` and `.env.example` so `check:env` validates them. Size: **S**.
3. **Wire real Sentry SDK or formal error forwarding** (`package.json`, `src/lib/security/sentry.ts`, `src/app/global-error.tsx`) — Install `@sentry/nextjs` (once approved against `stack.md`) or forward sanitized server/client errors when `SENTRY_DSN` is set. Size: **M**.
4. **Install Prisma client & add DB seed script** (`package.json`, `prisma/seed.ts`, `src/lib/tracking/store.ts`) — Add `prisma` and `@prisma/client` so `DatabaseStore` works without runtime module failure when `DATABASE_URL` is configured, plus an idempotent `seed.ts`. Size: **S**.
5. **Update legal & placeholder content hooks and media poster** (`src/app/privacy/page.tsx`, `src/app/cookies/page.tsx`, `src/content/home.ts`, `public/images/`) — Replace `[Company name]` / `[Contact email]` with real org constants and add `posterSrc` for `engine-test.mp4` once assets are supplied. Size: **S**.
6. **Raise test coverage to target thresholds** (`tests/unit/`, `tests/components/`) — Add tests for `useSectionTracking.ts` (`0%`), `src/lib/cookies/client.ts` (`13.3%`), `src/lib/security/rate-limit.ts` (`70.8%`), and `src/components/ui/` (`80.5%` -> >=85%) to hit 95% security/validation and 80% overall. Size: **M**.
7. **Upgrade `next` patch & add `vercel.json` / bundle analyzer** (`package.json`, `vercel.json`, `next.config.ts`) — Update `next` `16.5.0 -> 16.5.1`, add `vercel.json` pinning a low-latency region (e.g. `bom1`), and optionally gate `@next/bundle-analyzer` behind `ANALYZE=true`. Size: **S**.
8. **Refresh stale docs & add Husky pre-commit hook** (`README.md`, `docs/SERVICES.md`, `docs/SECURITY-ROUTES.md`, `.husky/`) — Update `SECURITY-ROUTES.md` (`proxy.ts` active), `SERVICES.md` (`RedisStore`), and `README.md` (`test:mobile` + env setup). Size: **S**.

## 4. Left for Me to Do Manually (Exact Order)

1. **Rotate exposed credentials immediately**: Rotate `RESEND_API_KEY` in Resend and `UPSTASH_REDIS_REST_TOKEN` in Upstash (since both were shared in chat), and update `.env.local`.
2. **Create/verify service accounts & keys**: Ensure production accounts and keys exist for **Resend**, **Cloudflare Turnstile** (site + secret keys), **Upstash Redis**, **Sentry** (DSN), **Analytics** (Vercel Analytics or Plausible if desired beyond first-party `/api/track`), and **PostgreSQL** (`DATABASE_URL` on Supabase or Neon).
3. **Configure domain & email DNS (Resend)**: Add your custom domain in Resend and publish the required **SPF, DKIM, and DMARC** DNS records; set `CONTACT_FROM_EMAIL` (e.g., `contact@teamagnipaksha.in`) and `CONTACT_TO_EMAIL` (`agnipaksha.vitbhopal@gmail.com`) once verified.
4. **Configure Vercel environment variables (Production & Preview)**: Add `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `DATABASE_URL`, and `SENTRY_DSN` separately for Production and Preview (`NEXT_PUBLIC_SITE_URL` must match each environment's Host header for `proxy.ts`!).
5. **Confirm Vercel plan & terms**: Verify Hobby vs Pro plan eligibility (note: student/non-commercial org usage under Hobby vs commercial/team sponsorship policies on Vercel) and enable GitHub branch protection requiring `CI` & `CodeQL`.
6. **Replace placeholders & add real media**: Supply real copy, team photos, rocket/engine images, poster image for `engine-test.mp4`, and crest/favicon/OG artwork to eliminate all `301` `[...]` placeholders (`npm run check:placeholders -- --strict`).
7. **Review legal pages**: Confirm the final entity name, contact email, and data retention wording on `/privacy` and `/cookies`.
8. **Run DB migrations & submit sitemap**: Run `npx prisma generate && npx prisma migrate deploy` against production `DATABASE_URL`, then verify `/sitemap.xml` and `/robots.txt` in Google Search Console.
9. **Set up uptime monitor**: Add Better Stack or UptimeRobot checks for `/` and `/sponsors` (and alert on `5xx`).
10. **Manual real-device QA**: Test live email delivery, Turnstile widget challenge, Safari on iPhone (`iPhone 14` WebKit), Android Chrome keyboard/back gesture, 3G/`Save-Data` video play, landscape mode, 130–150% text size, and screen reader navigation.

## 5. Env Variable Master Table

| Name | Read by (file) | Public / Secret | In `.env.example`? | In `env.ts`? | Needed for launch? |
| --- | --- | --- | --- | --- | --- |
| `NODE_ENV` | `src/proxy.ts`, `src/lib/cookies/server.ts`, `src/lib/security/sentry.ts`, `src/lib/tracking/store.ts` | Public (runtime) | No (platform-set) | Yes | Yes (platform-set) |
| `NEXT_PUBLIC_SITE_URL` | `src/lib/env.ts`, `src/app/layout.tsx`, `src/proxy.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` | Public | Yes | Yes | Yes |
| `RESEND_API_KEY` | `src/app/api/contact/route.ts` | Secret | Yes | Yes | Yes (for contact email) |
| `CONTACT_FROM_EMAIL` | `src/app/api/contact/route.ts` | Public/Config | Yes | Yes | Yes (for contact email) |
| `CONTACT_TO_EMAIL` | `src/app/api/contact/route.ts` | Public/Config | Yes | Yes | Yes (for contact email) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Not read yet (`scripts/check-env.ts` checks only) | Public | Yes | Yes | Yes (with Turnstile widget) |
| `TURNSTILE_SECRET_KEY` | `src/app/api/contact/route.ts` | Secret | Yes | Yes | Yes (anti-bot protection) |
| `UPSTASH_REDIS_REST_URL` | `src/lib/redis.ts` | Secret/Config | Yes | Yes | Recommended (prod rate limit & stats) |
| `UPSTASH_REDIS_REST_TOKEN` | `src/lib/redis.ts` | Secret | Yes | Yes | Recommended (prod rate limit & stats) |
| `DATABASE_URL` | `src/lib/tracking/store.ts`, `prisma/schema.prisma`, `scripts/check-env.ts` | Secret | **No** | **No** | Recommended (for persistent Postgres stats) |
| `SENTRY_DSN` | `src/lib/security/sentry.ts`, `scripts/check-env.ts` | Secret | **No** | **No** | Recommended (prod error alerts) |
| `NEXT_PUBLIC_SENTRY_DSN` | `src/lib/security/sentry.ts` | Public | **No** | **No** | Optional (if client Sentry added) |

## 6. Launch Verdict

**Verdict: `NOT READY`**

1. **Content & legal placeholders remain (`301` items)**: All 6 content modules (`src/content/*.ts`), real photos/crest artwork, video poster, and `[Company name]` / `[Contact email]` in `/privacy` and `/cookies` still contain placeholders.
2. **Credentials require rotation & domain verification**: `RESEND_API_KEY` and `UPSTASH_REDIS_REST_TOKEN` were pasted in chat and must be rotated; Resend currently uses `onboarding@resend.dev` -> `amangodara005@gmail.com` until custom domain DNS (SPF/DKIM/DMARC) is verified.
3. **Production pipeline gaps**: Contact form lacks the client Turnstile widget (`NEXT_PUBLIC_TURNSTILE_SITE_KEY` unused + CSP needs `challenges.cloudflare.com`), `DATABASE_URL`/`SENTRY_DSN` are missing from `src/lib/env.ts` and `.env.example`, `@prisma/client` is not installed yet, and test coverage is below targets (`62.7%` vs `80%` overall).

## 7. Next Prompt to Run

```text
TASK: Fix only the remaining agent launch-readiness items in docs/INTEGRATION-STATUS.md Section 3 (small diffs, beginner-friendly TypeScript with plain-English comments, strict CSP/security rules, no real keys in code):
1. Sync src/lib/env.ts and .env.example to include optional DATABASE_URL, SENTRY_DSN, and NEXT_PUBLIC_SENTRY_DSN matching scripts/check-env.ts.
2. Add the Cloudflare Turnstile widget to src/components/contact/ContactForm.tsx when NEXT_PUBLIC_TURNSTILE_SITE_KEY is defined, pass turnstileToken in POST /api/contact, and allow https://challenges.cloudflare.com in src/proxy.ts CSP (script-src, frame-src, connect-src) only when configured or safely restricted.
3. Install prisma and @prisma/client (if approved) and add prisma/seed.ts; wire @sentry/nextjs (or clean error forwarding) in src/lib/security/sentry.ts without leaking stack traces.
4. Update next to 16.5.1, add vercel.json (region bom1), and replace [Company name] / [Contact email] references in src/app/privacy/page.tsx and src/app/cookies/page.tsx with centralized constants from src/content/contact.ts.
5. Add unit/component tests for useSectionTracking.ts, src/lib/cookies/client.ts, rate-limit.ts, ContactForm Turnstile token flow, and ui/ edge cases to reach >=95% validation/security, >=85% ui, and >=80% overall coverage.
6. Refresh README.md, docs/SERVICES.md, and docs/SECURITY-ROUTES.md, then run CI=true (without .env.local): lint, tsc --noEmit, build, test:coverage, test:mobile, test:e2e, test:a11y, test:seo, test:security, check:env.
```
