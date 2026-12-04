# External Services & Local Fallbacks

| Service | Purpose | Status | Env Vars | Local Fallback |
| --- | --- | --- | --- | --- |
| Resend | Deliver `/api/contact` messages | Wired (inactive without key) | `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Returns `200 ok` without sending email |
| Cloudflare Turnstile | Bot protection on contact form | Wired (inactive without key) | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Skips server token verify when secret unset |
| Upstash Redis | Distributed rate limiting | Wired with fallback | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | In-memory sliding-window limiter (`rate-limit.ts`) |
| PostgreSQL + Prisma | Aggregate `SectionStat` storage | Schema + migration ready | `DATABASE_URL` | In-memory `DevStore` (`store.ts`) |
| Sentry | Production error reporting | Hooked (`sentry.ts`) | `SENTRY_DSN` / `NEXT_PUBLIC_SENTRY_DSN` | Sanitized `console.error` in development |

## Manual Steps Per Service
1. Create accounts/projects for Resend, Cloudflare Turnstile, Upstash Redis, and PostgreSQL (Supabase/Neon).
2. Add keys to `.env.local` locally and Vercel Environment Variables for Preview/Production.
3. Run `npm run check:env` to confirm `OK` across required keys.
