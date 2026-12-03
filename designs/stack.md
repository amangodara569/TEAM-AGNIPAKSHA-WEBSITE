# stack.md — Tech Stack (source of truth)

> Agent: use ONLY what is listed here. Do not add libraries without asking.

## Phase 1 (Home page now)
| Layer | Tool | Notes |
|---|---|---|
| Language | TypeScript (strict) | Everywhere. No plain .js files. |
| Framework | Next.js 14+ (App Router) + React | Server Components by default. `"use client"` only when needed (state, effects, animation). |
| Styling | Tailwind CSS | Colors/fonts/spacing come ONLY from `theme.md` tokens. |
| Animation | Framer Motion + GSAP (`gsap`, `@gsap/react`) | Scroll reveals, tab switches, hero slider, and GSAP 3D card flip / ScrollTrigger (approved). |
| Icons | lucide-react | Arrows, menu, close. |
| Fonts | `next/font` | Self-hosted. No Google Fonts `<link>`. |
| Images | `next/image` | Placeholders now, real photos later. |
| Lint/format | ESLint + Prettier | Run before saying "done". |

## Phase 2 (after all pages are UI-complete)
| Layer | Tool | Notes |
|---|---|---|
| Database | PostgreSQL (Supabase or Neon) | Projects, members, sponsors, posts, messages. |
| ORM | Prisma | Parameterized queries (blocks SQL injection). |
| Validation | Zod | Server AND client. |
| Auth (admin) | Auth.js | `/admin` only. Role check on every admin route. |
| Media CDN | Cloudinary or Cloudflare R2 | Auto WebP/AVIF, resize, global cache. |
| Email | Resend | Contact form. |
| Bot protection | Cloudflare Turnstile | Contact form. |
| Rate limit | Upstash Ratelimit (or simple in-memory) | Contact form + login. |

## Phase 3 (production)
| Layer | Tool |
|---|---|
| Hosting | Vercel (+ Cloudflare DNS/WAF in front) |
| Monitoring | Sentry (errors), Vercel Analytics or Plausible |
| CI/CD | GitHub Actions: lint + typecheck + build on every push |
| Testing | Playwright (key flows) |
| Backups | Automatic DB backups |

## Folder structure
```
src/
  app/                 # routes (page.tsx, layout.tsx)
    page.tsx           # Home
  components/
    ui/                # ALL shared design components (see theme.md)
    layout/            # Navbar, Footer
    home/              # one file per home section (Hero.tsx, MissionVision.tsx ...)
  content/
    home.ts            # ALL home page text/data (placeholders live here)
  lib/                 # helpers (utils, constants)
  styles/
    globals.css        # theme CSS variables
docs/                  # these md files
```

## Rules
- Sections only compose components from `components/ui/`. No per-section styling.
- One section = one component file, max ~150 lines.
- All text/data in `src/content/home.ts`, never hardcoded inside JSX.
- Mobile first. Test 375px, 768px, 1280px.

## Performance rules
- Only hero image 1 uses `priority`. All others lazy.
- Every image has width + height (or `fill` in a sized parent) so layout never jumps.
- Video: `muted loop playsInline`, `preload="none"`, poster image, play only when in view.
- Target Lighthouse 90+ (LCP, CLS, INP).

## Security basics (apply from day 1)
- Security headers + CSP in `next.config.ts`.
- No secrets in code. Use `.env.local` (git-ignored) and `.env.example`.
- External links: `rel="noopener noreferrer"`.
- Never use `dangerouslySetInnerHTML`.
- `npm audit` before deploy.
