# Security Route & Input Inventory

- **Next.js version**: `16.5.0` (`npm outdated next` returned no updates)
- **Middleware (`src/proxy.ts`)**: None (no global matcher, rate limit, Host/method guard, or CSP nonce yet)
- **`next.config.ts` surface**: `images.remotePatterns`: none; `redirects`: none; `rewrites`: none; `poweredByHeader`/`productionBrowserSourceMaps`: default (enabled/not disabled); `headers()` sets static CSP (`'unsafe-inline'`), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` (no HSTS/COOP)
- **Dangerous sinks scan (`src/`)**: `dangerouslySetInnerHTML`, `innerHTML`, `eval(`, `new Function`, `child_process`, `fs`, `searchParams`, `useSearchParams`, `window.location`, `location.hash`, `axios`, `redirect(` -> 0 hits; `fetch(` -> 1 hit (`src/components/contact/ContactForm.tsx:49`, hardcoded `"/api/contact"`)

## Route & Surface Inventory

| Route | Method | Inputs (params/query/body/headers/cookies) | Reads/writes what | Validated? | Rate limited? | Risk (L/M/H) |
| --- | --- | --- | --- | --- | --- | --- |
| `/` (`src/app/page.tsx`) | GET | Headers (unvalidated Host/query ignored by static page) | Static `src/content/home.ts` | No | No | L |
| `/blog` (`src/app/blog/page.tsx`) | GET | Headers / ignored query | Static blog content | No | No | L |
| `/contact` (`src/app/contact/page.tsx`) | GET | Headers / ignored query | Static contact page + client form | No | No | L |
| `/members` (`src/app/members/page.tsx`) | GET | Headers / ignored query | Static members content | No | No | L |
| `/projects` (`src/app/projects/page.tsx`) | GET | Headers / ignored query | Static projects content | No | No | L |
| `/projects/engines` (`src/app/projects/engines/page.tsx`) | GET | Headers / ignored query | Static engines content | No | No | L |
| `/projects/motors` (`src/app/projects/motors/page.tsx`) | GET | Headers / ignored query | Static motors content | No | No | L |
| `/projects/payload` (`src/app/projects/payload/page.tsx`) | GET | Headers / ignored query | Static payload content | No | No | L |
| `/sponsors` (`src/app/sponsors/page.tsx`) | GET | Headers / ignored query | Static sponsors content | No | Yes (`proxy.ts`) | L |
| `/privacy` (`src/app/privacy/page.tsx`) | GET | Headers / ignored query | Static privacy policy | No | Yes (`proxy.ts`) | L |
| `/cookies` (`src/app/cookies/page.tsx`) | GET | Headers / ignored query | Static cookie policy | No | Yes (`proxy.ts`) | L |
| `/api/contact` (`src/app/api/contact/route.ts`) | POST | JSON body (`name`, `email`, `message`, `company`, `turnstileToken`), headers (`Origin`/`Content-Length`/`Content-Type`) | Optional Turnstile + Resend | Yes (Zod strict, 16 KB) | Yes (10/min + proxy) | L |
| `/api/consent` (`src/app/api/consent/route.ts`) | POST | JSON body (`prefs`, `analytics`), `Origin` | Sets `site_consent` cookie, deletes `site_prefs` if withdrawn | Yes (Zod strict, 2 KB) | Yes (30/min + proxy) | L |
| `/api/prefs` (`src/app/api/prefs/route.ts`) | POST | JSON body (`motion`, `slideshowAutoplay`, `lastSection`, `topSections`), `site_consent` cookie | Sets `site_prefs` cookie (500 B cap) | Yes (Zod strict, 1 KB) | Yes (30/min + proxy) | L |
| `/api/track` (`src/app/api/track/route.ts`) | POST | JSON body (`events[]`: route, section, views, dwellMs), `Origin`, `User-Agent` (bot filter only) | Writes aggregate `SectionStat` via `StatsStore` (no IP/UA/ID stored) | Yes (Zod allow-list, 2 KB) | Yes (30/min + proxy) | L |
| Dynamic segments (`[slug]`, etc.) | — | None in `src/app/` | — | — | — | L |
| Server actions | — | None in `src/` | — | — | — | L |
| Metadata routes (`sitemap.ts`, `robots.ts`, `manifest.ts`) | — | None in `src/app/` | — | — | — | L |
| `src/proxy.ts` (Next 16 middleware) | ALL | All request paths, methods, headers, query strings | None (missing) | No | No | H |

## Top Gaps by Risk

1. **High — `/api/contact` (`POST`) lacks strict validation, rate limiting, CSRF/Origin check, body size cap, and bot protection**: Manual regex checks only; unbounded JSON body and floods are possible.
2. **High — Missing `src/proxy.ts` edge guard**: No Host allow-list, HTTP method allow-list, path-traversal/scanner-probe rejection, global rate limiting, CSP nonces, HSTS, or COOP.
3. **Medium — `next.config.ts` exposure & CSP**: Uses `'unsafe-inline'` in CSP, leaves `poweredByHeader` on, and does not explicitly disable `productionBrowserSourceMaps` or lock `images.remotePatterns`.
4. **Medium — Missing `not-found.tsx`, `error.tsx`, `global-error.tsx`, and API `withSafeHandler`**: Unhandled runtime errors could expose default Next error details instead of branded `ui/` fallbacks.
5. **Low — Missing `src/lib/env.ts` startup validation**: Env vars in `.env.example` are not schema-validated at runtime.
