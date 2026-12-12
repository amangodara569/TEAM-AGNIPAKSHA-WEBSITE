# Automated Test Report

- **Date**: 2026-12-12
- **Target**: `/run/media/foxtrot/System/TEAM WEBSITE` (Next.js `16.5.0`, `CI=true`, no `.env.local`)

## Commands & Suite Results

| Command / Suite | Passed | Failed | Skipped | Notes |
| --- | --- | --- | --- | --- |
| `npm run lint` | Pass | 0 | 0 | Clean |
| `npx tsc --noEmit` | Pass | 0 | 0 | Strict TypeScript clean |
| `npm run build` | Pass | 0 | 0 | 22/22 routes + `/api/{consent,contact,prefs,track}` + `proxy` |
| `npm run test:unit` | 36 | 0 | 0 | 6 files |
| `npm run test:components` | 31 | 0 | 0 | 6 files |
| `npm run test:mobile` (`Pixel 7` CI) | 23 | 0 | 23 | 23 mobile tests passed on `Pixel 7`; 23 desktop `chromium` tests skipped by profile |
| `tests/mobile` (`iPhone 14` local WebKit) | 0 | 23 | 0 | Blocked locally on Fedora host missing Ubuntu WebKit system libs (`libicu74`/`libjpeg-turbo8`) |
| `npm run test:e2e` (`chromium` + `Pixel 7`) | 48 | 0 | 0 | All routes, nav, contact form, responsive, reduced motion |
| `npm run test:a11y` (`chromium` + `Pixel 7`) | 24 | 0 | 0 | All 11 routes + keyboard Tab flow pass (0 serious/critical violations) |
| `npm run test:seo` (`chromium` + `Pixel 7`) | 26 | 0 | 0 | All 11 routes, canonical, OG/Twitter, sitemap, robots, JSON-LD pass |
| `npm run test:security` (`chromium` + `Pixel 7`) | 28 | 0 | 0 | Nonce CSP, HSTS, COOP, `no-store`, 400 Host, 414 URL, 403/405/404 pass |
| Lighthouse mobile (`390x844` via CDP) | 3 | 0 | 0 | `/` Perf `100` (`925ms` LCP), `/blog` Perf `95`, `/contact` Perf `100` (`766ms` LCP), `CLS 0` on all 3 |

## Lighthouse Mobile Scores (Post-Optimization)

| URL | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 96 | 100 | 925 ms | 0 | 47 ms |
| `/blog` | 95 | 100 | 100 | 100 | 2983 ms | 0 | 48 ms |
| `/contact` | 100 | 100 | 96 | 100 | 766 ms | 0 | 24 ms |

## Mobile Bugs Found & Fixed

- `src/app/loading.tsx` & `src/app/layout.tsx`: Added `hero-min-h` (`100vh`/`100svh`) so streaming Suspense fallback never shifts `<footer>` into view (`CLS 0.46 -> 0`).
- `src/components/home/Hero.tsx` & `src/components/ui/Reveal.tsx`: Replaced `framer-motion` in `Reveal` with lightweight CSS+`IntersectionObserver`, added `immediate` prop on Hero/Contact headers (`LCP 3745ms -> 925ms`), and switched Hero height to `100svh`.
- `src/lib/cookies/types.ts` & `src/components/providers/PreferencesProvider.tsx`: Separated pure cookie types/helpers from Zod schemas so `111 KB` of Zod no longer loads on non-form routes.
- `src/components/ui/Button.tsx`, `NavLink.tsx`, `IconLink.tsx`, `Slideshow.tsx`: Enforced `44px` (`--touch-target`) tap targets everywhere, fixed `Button` icon wrapping, added `touch-pan-y` and off-screen `IntersectionObserver` pause on `Slideshow`.
- `src/components/home/SubsystemSchematic.tsx` & `src/components/ui/Tabs.tsx`: Added horizontal `scroll-snap` tabs on mobile and separated tap `selectedPart` from mouse hover so mobile taps toggle parts cleanly.
- `src/components/layout/Navbar.tsx` & `src/components/ui/CookieBanner.tsx`: Added `safe-area-inset-*` spacing, mobile drawer focus trap + `popstate` close, and compact scrollable banner.
- `src/components/ui/OptimizedVideo.tsx`: Added poster-until-tap-play gating on mobile and `Save-Data` connections, plus `min-h-[220px]` mobile aspect support.

## Test on Real Devices by Hand

- **iPhone (Safari)**: Real Safari visual pass, safe-area notch clearance, swipe + vertical scroll, input zoom check, and `iPhone 14` WebKit Playwright run.
- **Android phone (Chrome)**: Soft keyboard scroll behavior on `/contact`, back gesture vs mobile drawer, and video tap-to-play.
- **Slow network / Save-Data**: 3G throttle check for hero LCP, disabled next-slide preloading, and deferred video loading.
- **Landscape mode**: Short-viewport check on Hero, CookieBanner, and CookieSettings dialog.
- **Large text size**: OS/browser text scaling (130%–150%) for `clamp()` headings and card wrapping.
- **Dark mode**: Forced-colors / OLED dark rendering contrast check.
