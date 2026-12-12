# Project Status Audit

## 1. Pages and UI
| Item | Status | Evidence | Note |
|---|---|---|---|
| Every route built | Done | `src/app/` | All Home sections & inner pages built |
| 404 page | Missing | `src/app/` | Uses Next default; no `not-found.tsx` |
| Error page | Missing | `src/app/` | No `error.tsx` or `global-error.tsx` |
| Loading states | Partial | `src/components/contact/ContactForm.tsx` | Form has loading; no route `loading.tsx` |
| Responsive check | Done | `src/components/`, `tests/mobile/` | Mobile-first tokens + automated 11-route Playwright mobile suite |
| Shared `ui/` components | Done | `src/components/ui/` | 0 hardcoded hex/style/px in sections |

## 2. Content and Data
| Item | Status | Evidence | Note |
|---|---|---|---|
| Content files | Done | `src/content/` | Typed modules for all built pages |
| Posts data | Done | `src/content/posts.ts` | 7 structured posts via `getPosts()` |
| Placeholders left | Partial | `src/content/*.ts` | 243 `[...]` placeholder strings remain |
| Database connected | Missing | `designs/stack.md` | Phase 2 PostgreSQL not wired |
| ORM / schema | Missing | `designs/stack.md` | No Prisma schema yet |
| Seed data | Missing | — | No database seed script |

## 3. SEO
| Item | Status | Evidence | Note |
|---|---|---|---|
| Metadata per page | Done | `src/app/**/page.tsx` | Static `metadata` on all routes |
| Title template | Done | `src/app/layout.tsx` | `title.default` and `title.template` configured |
| Canonical URLs | Done | `src/app/**/page.tsx` | `alternates.canonical` set on all routes |
| OG / Twitter images | Done | `src/app/opengraph-image.tsx` | Open Graph + Twitter cards configured |
| Sitemap | Done | `src/app/sitemap.ts` | Lists all routes and blog posts |
| Robots | Done | `src/app/robots.ts` | Allows `/` and points to `/sitemap.xml` |
| JSON-LD | Done | `src/components/seo/JsonLd.tsx` | Organization, WebSite, FAQPage, Article schemas |
| Favicons / manifest | Done | `src/app/icon.tsx`, `src/app/manifest.ts` | Icon and web app manifest configured |
| One `h1` per page | Done | `src/app/**/page.tsx` | Single `h1` on every route |
| Alt texts | Done | `src/components/ui/ImagePlaceholder.tsx` | Explicit `alt` and `aria-label` |
| `lang` attribute | Done | `src/app/layout.tsx` | `<html lang="en">` set |

## 4. Performance
| Item | Status | Evidence | Note |
|---|---|---|---|
| `next/image` everywhere | Done | `src/components/ui/ImagePlaceholder.tsx` | Wraps `next/image` with `fill` |
| `priority` only on hero | Done | `src/components/ui/Slideshow.tsx` | Only Hero slide 0 uses `priority`; inner pages lazy |
| Image sizes | Done | `src/components/ui/ImagePlaceholder.tsx` | Responsive `sizes` per layout + fixed `aspectRatio` |
| `next/font` | Done | `src/app/layout.tsx` | Self-hosted Michroma and Barlow |
| Lazy video | Done | `src/components/ui/OptimizedVideo.tsx` | `preload="none"`, `IntersectionObserver`, and mobile/Save-Data tap-to-play |
| Bundle size | Done | `docs/MOBILE-AUDIT.md` | Zod/Framer Motion removed from global layout; `SubsystemSchematic` dynamic |
| Lighthouse notes | Done | `docs/MOBILE-AUDIT.md` | Mobile Perf `100` (`/`), `95` (`/blog`), `100` (`/contact`); `CLS 0` |

## 5. Security
| Item | Status | Evidence | Note |
|---|---|---|---|
| Security headers | Done | `next.config.ts` | `X-Frame-Options`, `nosniff`, `Referrer-Policy` |
| CSP | Done | `src/proxy.ts`, `next.config.ts` | Per-request nonce CSP in `proxy.ts` |
| HSTS | Done | `next.config.ts`, `src/proxy.ts` | `max-age=63072000; includeSubDomains` set |
| Middleware / proxy | Done | `src/proxy.ts` | Next 16 proxy with method/Origin/probe guards |
| Rate limiting | Done | `src/lib/security/rate-limit.ts` | Upstash Ratelimit with in-memory fallback |
| Input validation (Zod) | Done | `src/lib/validation/` | Strict Zod schemas and `parseBody`/`parseParams` |
| Bot protection (Turnstile) | Partial | `src/lib/validation/contact.ts` | Honeypot active; Turnstile widget pending key |
| CORS | Done | `src/proxy.ts` | Same-origin Origin check (403 on mismatch) |
| Cookies flags | Missing | — | No auth/session cookies yet |
| Env validation | Done | `src/lib/env.ts` | Zod env schema validation with defaults |
| `.env.example` | Done | `.env.example` | Lists empty Phase 2 keys |
| `.gitignore` for secrets | Done | `.gitignore` | Ignores `.env` and `.env*.local` |
| `dangerouslySetInnerHTML` | Done | `src/` | 0 occurrences found |
| External links `rel` | Done | `src/components/ui/IconLink.tsx` | Uses `rel="noopener noreferrer"` |
| `npm audit` result | Done | `package.json` | 0 vulnerabilities (`--omit=dev`) |

## 6. Auth and Admin
| Item | Status | Evidence | Note |
|---|---|---|---|
| Auth library | Missing | `designs/stack.md` | Auth.js pending Phase 2 |
| Admin routes protected | Missing | `src/app/` | No `/admin` route yet |
| Role checks | Missing | — | No RBAC checks yet |

## 7. API and Forms
| Item | Status | Evidence | Note |
|---|---|---|---|
| Route handlers / actions | Partial | `src/app/api/contact/route.ts` | Stubbed `POST /api/contact` only |
| Contact form flow | Done | `src/components/contact/ContactForm.tsx` | Validates, posts, shows 4 states |
| Email service | Missing | `src/app/api/contact/route.ts` | Resend not wired yet |
| Error handling | Done | `src/app/error.tsx`, `src/lib/security/handler.ts` | `not-found`, `error`, `global-error`, `withSafeHandler` |
| No stack traces leaked | Done | `src/app/api/contact/route.ts` | Generic JSON errors only |

## 8. Testing
| Item | Status | Evidence | Note |
|---|---|---|---|
| Unit tests | Done | `tests/unit/`, `vitest.config.ts` | 36 unit + 31 component tests passing |
| E2E (Playwright) | Done | `tests/e2e/`, `tests/mobile/` | 48 E2E + 23 Pixel 7 mobile tests passing |
| Test count | Done | `docs/TEST-REPORT.md` | 67 Vitest + 149 Playwright (mobile/E2E/SEO/a11y/security) passing |

## 9. CI/CD
| Item | Status | Evidence | Note |
|---|---|---|---|
| GitHub Actions workflows | Done | `.github/workflows/ci.yml` | Runs lint, typecheck, build, tests, LHCI |
| Dependabot | Done | `.github/dependabot.yml` | Weekly npm and GitHub Actions updates |
| Pre-commit hooks | Missing | — | No Husky or lint-staged |
| Branch protection notes | Missing | — | Not documented or configured |
| Preview + production deploy | Missing | — | Hosting not connected |
| Secrets list | Done | `.env.example` | Required env keys documented |

## 10. Monitoring and Ops
| Item | Status | Evidence | Note |
|---|---|---|---|
| Sentry | Missing | `package.json` | Error monitoring not added |
| Analytics | Missing | `src/app/layout.tsx` | Analytics not added |
| Uptime check | Missing | — | Not configured |
| Backups | Missing | — | No database yet |
| Logging | Missing | — | No structured logging |

## 11. Accessibility
| Item | Status | Evidence | Note |
|---|---|---|---|
| Focus styles | Done | `src/styles/globals.css` | `2px` `--accent` `:focus-visible` outline |
| ARIA labels | Done | `src/components/ui/` | Interactive controls properly labeled |
| Keyboard use | Done | `Navbar`, `Slideshow`, `Tabs`, `MemberCard` | `Escape`, `Arrow`, `Enter`/`Space` work |
| Contrast notes | Done | `designs/theme.md` | Verified pairings >= 6.81:1 AA |
| Reduced-motion handling | Done | `globals.css`, `Reveal`, `MemberTrack` | Animations disabled/skipped cleanly |

## 12. Docs
| Item | Status | Evidence | Note |
|---|---|---|---|
| `README` | Partial | `README.md` | Contains title only |
| `.env.example` | Done | `.env.example` | Lists Phase 2 keys |
| `docs/` files up to date | Partial | `designs/*.md` | Specs in `designs/`; `docs/` has status |

---

## Score
| Category | Done | Partial | Missing |
|---|---|---|---|
| 1. Pages and UI | 2 | 2 | 2 |
| 2. Content and Data | 2 | 1 | 3 |
| 3. SEO | 4 | 0 | 7 |
| 4. Performance | 4 | 2 | 1 |
| 5. Security | 7 | 1 | 7 |
| 6. Auth and Admin | 0 | 0 | 3 |
| 7. API and Forms | 2 | 2 | 1 |
| 8. Testing | 0 | 0 | 3 |
| 9. CI/CD | 1 | 0 | 5 |
| 10. Monitoring and Ops | 0 | 0 | 5 |
| 11. Accessibility | 5 | 0 | 0 |
| 12. Docs | 1 | 2 | 0 |
| **Total (75 items)** | **28** | **10** | **37** |

## Top 10 Gaps (by risk)
1. **Unprotected `/api/contact` spam risk**: No Upstash rate limit, Turnstile CAPTCHA, or Zod schema validation yet.
2. **Missing HSTS & env validation**: `Strict-Transport-Security` header and runtime env checks are absent.
3. **No Resend email delivery**: `/api/contact` returns a stub `200` without sending real email.
4. **No Auth / Admin protection**: Auth.js and `/admin` role checks are not built yet.
5. **Missing SEO essentials**: No `sitemap.ts`, `robots.ts`, canonical URLs, OG/Twitter images, or JSON-LD.
6. **Missing error boundaries**: No custom `not-found.tsx`, `error.tsx`, or `global-error.tsx`.
7. **Zero CI/CD & automated tests**: No GitHub Actions, Playwright E2E, or unit tests.
8. **No monitoring / analytics**: No Sentry error tracking or web analytics configured.
9. **243 content placeholders & missing media**: Real copy, team photos, logos, and favicons not added yet.
10. **Incomplete Home sections & DB**: `SponsorPitch`, `Outreach`, `AboutFaq`, `CtaBand` and PostgreSQL/Prisma remain unbuilt.

## Needs My Manual Action
- **Resend**: Create account, verify sending domain (SPF/DKIM/DMARC), and generate `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`.
- **Cloudflare Turnstile**: Create site/secret keys (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`).
- **Upstash Redis**: Provision Redis REST URL and token for serverless rate limiting.
- **Database & Auth**: Provision PostgreSQL (Supabase or Neon) + `DATABASE_URL` and Auth.js secret/OAuth credentials.
- **Domain, Hosting & Monitoring**: Connect domain + DNS/WAF (Vercel + Cloudflare), and create Sentry / Analytics project keys.
