# Heading Scramble Effect (`feat/scramble-headings`)

## 1. Heading Inventory (`<h1>` and `<h2>` across `src/`)

| File | Tag | Uses shared component? | Action / Scope |
|---|---|---|---|
| `src/components/home/Hero.tsx` | `<h1>` | Switched to `ScrambleText` | Included (Hero H1, subject to LCP/CLS check) |
| `src/components/ui/PageHeader.tsx` | `<h1>` | Shared (`PageHeader` + `ScrambleText`) | Included (`/blog`, `/members`, `/projects/*`, `/sponsors`, `/privacy`, `/cookies`) |
| `src/app/contact/page.tsx` | `<h1>` | Split hero H1 switched to `ScrambleText` | Included (split layout preserved without design change) |
| `src/app/not-found.tsx` | `<h1>` | Raw fallback 404 heading | Excluded (error/fallback page) |
| `src/app/error.tsx` | `<h1>` | Raw error boundary heading | Excluded (must stay dependency-free on crash) |
| `src/app/global-error.tsx` | `<h1>` | Raw root error heading | Excluded (must stay dependency-free on crash) |
| `src/components/ui/SectionHeading.tsx` | `<h2>` | Shared (`SectionHeading` + `ScrambleText`) | Included (all home sections, `/sponsors#join`, `/members` lead & groups) |
| `src/components/home/CtaBand.tsx` | `<h2>` | Side-by-side CTA headline switched to `ScrambleText` | Included (home CTA section H2) |
| `src/app/blog/page.tsx` | `<h2>` | Post article title inside list | Excluded (article/card title, not `SectionHeading`) |
| `src/components/projects/ProjectBlueprint.tsx` | `<h2>` | Project item name inside blueprint | Excluded (project item title, not `SectionHeading`) |
| `src/app/privacy/page.tsx` | `<h2>` | Legal card titles | Excluded (card headings inside `<Card>`) |
| `src/app/cookies/page.tsx` | `<h2>` | Cookie card titles | Excluded (card headings inside `<Card>`) |
| `src/components/ui/CookieSettingsDialog.tsx` | `<h2>` | Modal dialog title | Excluded (dialog heading, not page section) |
| `src/components/layout/Footer.tsx` | `<h2>` | Footer column headings | Excluded per scope rule |

## 2. Browser Verification (Desktop `1280px` & Mobile `375px`)

Verified against production build (`npx next start -p 3100`). Every route tested at `1280x800` and `375x812`: `0 px` bounding-box shift (`0 ms`, `300 ms`, `600 ms`, end), `0` remaining scramble cells after settle, `0` replay on scroll back up, accent color `rgb(255, 122, 26)` preserved, `0` horizontal overflow, `0` console errors, and `0` active scramble cells under `reducedMotion: "reduce"`.

| Page | Headings checked (`h1`, `section h2`) | Max box shift | Pass/Fail | Screenshot path (`start` / `mid` / `end`) |
|---|---|---|---|---|
| `/` (`1280px`, `375px`) | 8 | `0 px` | Pass | `docs/scramble-screenshots/home-{desktop,mobile}-{hero-,}{start,mid,end}.png` |
| `/projects` (`1280px`, `375px`) | 3 | `0 px` | Pass | `docs/scramble-screenshots/projects-{desktop,mobile}-{start,mid,end}.png` |
| `/projects/motors` (`1280px`, `375px`) | 2 | `0 px` | Pass | `docs/scramble-screenshots/projects-motors-{desktop,mobile}-{start,mid,end}.png` |
| `/projects/engines` (`1280px`, `375px`) | 2 | `0 px` | Pass | `docs/scramble-screenshots/projects-engines-{desktop,mobile}-{start,mid,end}.png` |
| `/sponsors` (`1280px`, `375px`) | 2 | `0 px` | Pass | `docs/scramble-screenshots/sponsors-{desktop,mobile}-{start,mid,end}.png` |
| `/members` (`1280px`, `375px`) | 7 | `0 px` | Pass | `docs/scramble-screenshots/members-{desktop,mobile}-{start,mid,end}.png` |
| `/contact` (`1280px`, `375px`) | 1 | `0 px` | Pass | `docs/scramble-screenshots/contact-{desktop,mobile}-{start,mid,end}.png` |
| `/blog` (`1280px`, `375px`) | 8 | `0 px` | Pass | `docs/scramble-screenshots/blog-{desktop,mobile}-{start,mid,end}.png` |

## 3. Performance (Lighthouse Mobile on `/`)

| Metric | Prior Baseline (`docs/MOBILE-AUDIT.md`) | Current Run (After Scramble) | Note |
|---|---|---|---|
| Performance | `100` | `88` | Hero photo (added after `MOBILE-AUDIT.md`) is now LCP element |
| Accessibility | `100` | `100` | Pass |
| Best Practices | `96` | `96` | Pass |
| SEO | `100` | `100` | Pass |
| LCP | `925 ms` | `3997 ms` | LCP node is `<img>` (`WhatsApp Image 2026-12-30`, `25.2 KB` WebP), not Hero `<h1>` |
| CLS | `0` | `0` | Exact `0` layout shift kept across all headings |
| TBT | `47 ms` | `31 ms` | Within `< 200 ms` budget |

Note on Hero `<h1>`: Hero `<h1>` adds `0` CLS and `0` render delay (`<img>` controls mobile LCP); Hero `<h1>` scramble is kept because it does not cause the LCP figure, while the hero slideshow's image preloading remains the cause of LCP > `2500 ms` on mobile 4G throttling.

## 4. Test Results (with `CI=true` and `.env.local` temporarily moved)

- `npm run lint`: Pass
- `npx tsc --noEmit`: Pass
- `CI=true NEXT_PUBLIC_SITE_URL=https://agnipaksha.space npm run build`: Pass
- `CI=true npm run test:unit`: Pass (`53 passed`, `7 files`)
- `CI=true npm run test:components`: Pass (`38 passed`, `8 files`)
- `CI=true npm run test:e2e`: Pass (`60 passed`)
- `CI=true npm run test:a11y`: Pass (`22 passed`)
- `CI=true npm run test:seo`: Pass (`26 passed`)
- `CI=true npm run test:security`: Pass (`26 passed`)
- `CI=true npm run test:mobile`: Pass (`21 passed`, `23 skipped` iPhone 14 WebKit skipped in `CI=true`)

## 5. Proposed Commit Message (Not Pushed)

```text
feat(ui): add accessible 0-CLS scramble-decode effect to headings
```
