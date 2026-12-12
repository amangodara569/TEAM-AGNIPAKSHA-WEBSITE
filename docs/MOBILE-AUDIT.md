# Mobile Audit & Optimization Ledger

- **Date**: 2026-12-12
- **Viewports Tested**: `320px`, `360px`, `375px`, `390px`, `412px`, `768px` (portrait & landscape, touch enabled)
- **Routes Audited (11)**: `/`, `/blog`, `/contact`, `/cookies`, `/members`, `/privacy`, `/projects`, `/projects/engines`, `/projects/motors`, `/projects/payload`, `/sponsors`
- **Severity Counts (Before -> After)**: **13 H / 11 M / 4 L (28 total)** -> **0 H / 0 M / 0 L open**

## 1. Issue Audit Table (Before vs After)

| Route | Problem | Severity (H/M/L) | File | Status |
|---|---|---|---|---|
| `/` | `Hero` uses `min-h-screen` (`100vh`) instead of `100svh` fallback; browser bar clips bottom controls and landscape mode crowds headline | H | `src/components/home/Hero.tsx` | Fixed (`hero-min-h` with `100vh`/`100svh`, safe-area top padding) |
| `/` | `Hero` wraps `<h1>` and CTA in `<Reveal>` (`opacity: 0` on SSR), causing 1096ms element render delay and 3745ms mobile LCP | H | `src/components/home/Hero.tsx` | Fixed (`<Reveal immediate>`, LCP `3745 ms -> 925 ms`) |
| `All routes` | `Loading` fallback (`~380px` tall) streams before `{children}`, shifting `<footer>` from in-viewport to off-screen (`CLS = 0.44–0.46`) | H | `src/app/loading.tsx`, `src/app/layout.tsx` | Fixed (`hero-min-h` on `Loading` & `#main-content`, `CLS = 0`) |
| `/contact` | `IconLink` email (`agnipaksha.vitbhopal@gmail.com`) overflows horizontally at `320px` and `375px` (`scrollWidth = 385px`) | H | `src/app/contact/page.tsx`, `src/components/ui/IconLink.tsx` | Fixed (`[overflow-wrap:anywhere]`, `min-w-0`) |
| `/sponsors` | `PageHeader` `<h1>`, `Button` (`Partner with us`), and `IconLink` email overflow horizontally at `320px` (`scrollWidth = 381px`) | H | `src/components/ui/PageHeader.tsx`, `src/components/ui/Button.tsx`, `src/app/sponsors/page.tsx` | Fixed (`--heading-h1` `clamp()`, `max-w-full`, wrapping) |
| `/members` | `MemberTrack` horizontal card strip overflows root width at `360px` landscape and `375px` portrait (`scrollWidth = 411px`) | H | `src/components/members/MemberTrack.tsx`, `src/styles/globals.css` | Fixed (`overflow-x-clip` wrapper, `html`/`body` `overflow-x: clip`) |
| `All routes` | `Button size="sm"` is `h-9` (`36px < 44px` minimum tap target) across banners, headers, tabs, and dialogs | H | `src/components/ui/Button.tsx` | Fixed (`--touch-target: 44px` across all sizes/variants) |
| `/` | `Slideshow` dot buttons are `28px` wide (`< 44px`), carousel lacks `touch-action: pan-y`, and autoplay runs when scrolled off screen | H | `src/components/ui/Slideshow.tsx` | Fixed (`min-w-[44px]`, `touch-pan-y`, `IntersectionObserver`) |
| `All routes` | `Navbar` mobile drawer lacks focus trap and `safe-area-inset-top`, uses `88px` height on mobile, and dropdown lacks `(hover: hover)` guard | H | `src/components/layout/Navbar.tsx` | Fixed (`--nav-height: 4rem` mobile, focus trap, `popstate`, hover guard) |
| `All routes` | `CookieBanner` lacks `safe-area-inset-bottom` and scroll overflow on short screens, covers bottom controls, and `"Cookie Policy"` link is `< 44px` | H | `src/components/ui/CookieBanner.tsx` | Fixed (`safe-area-inset-bottom`, `max-h-[45svh]`, 44px link) |
| `All routes` | `PreferencesProvider` imports Zod via `cookies/schemas` (`111 KB` on every route); `Reveal` eagerly pulls `framer-motion` (`143 KB`) everywhere | H | `src/components/providers/PreferencesProvider.tsx`, `src/lib/cookies/types.ts`, `src/components/ui/Reveal.tsx` | Fixed (Zod removed from non-form routes; CSS+IO `Reveal`) |
| `/` | `OptimizedVideo` has no poster fallback, autoplays on mobile/Save-Data instead of poster-until-tap-play, and `21/8` aspect is too short on 320px | H | `src/components/ui/OptimizedVideo.tsx` | Fixed (poster + Play tap gate on mobile/`Save-Data`, `min-h-[220px]`) |
| `/contact` | `ContactForm` inputs omit `autoComplete`, `inputMode`, and `enterKeyHint`; inputs need keyboard-safe `scroll-margin-bottom` | H | `src/components/contact/ContactForm.tsx`, `src/components/ui/Input.tsx`, `src/components/ui/Textarea.tsx` | Fixed (`autoComplete`, `inputMode`, `enterKeyHint`, `scroll-mb-*`) |
| `All routes` | `NavLink`, `IconLink`, `Button variant="link"`, and `/contact` `tel:` link have `< 44px` touch height (`16–32px`) | M | `src/components/ui/NavLink.tsx`, `src/components/ui/IconLink.tsx`, `src/components/ui/Button.tsx`, `src/app/contact/page.tsx` | Fixed (`min-h-[var(--touch-target)]`) |
| `/` | `SubsystemSchematic` part buttons are `< 44px` tall and only highlight on hover/focus without click/tap toggle | M | `src/components/home/SubsystemSchematic.tsx` | Fixed (44px buttons + separate `selectedPart` tap toggle) |
| `/` | `Tabs` open detail view stacks vertical buttons below panel instead of horizontal `scroll-snap` tabs on mobile | M | `src/components/ui/Tabs.tsx` | Fixed (horizontal `snap-x` tablist above panel on mobile) |
| `/` | `MissionLog` thumbnail/hover effects and `MemberCard`/`PostCard` scale transitions lack `(hover: hover)` media gating | M | `src/components/home/MissionLog.tsx`, `src/components/ui/MemberCard.tsx`, `src/components/ui/PostCard.tsx` | Fixed (visible mobile thumb + `@media (hover: hover)` classes) |
| `All routes` | `ImagePlaceholder` hardcodes `sizes="100vw"` even inside grid cards and thumbnails | M | `src/components/ui/ImagePlaceholder.tsx` | Fixed (responsive `sizes` prop across cards/grids) |
| `/` | `Marquee` animates when off-screen and header/banner use heavy `backdrop-blur-2xl`/`blur(18px)` on mobile GPUs | M | `src/components/ui/Marquee.tsx`, `src/styles/globals.css`, `src/components/layout/Navbar.tsx` | Fixed (`IntersectionObserver` pause, blur disabled on `pointer: coarse`) |
| `All routes` | Missing `-webkit-tap-highlight-color`, `overscroll-behavior`, token-driven `scroll-padding-top`, and `clamp()` heading sizes | M | `src/styles/globals.css`, `src/components/ui/SectionHeading.tsx`, `src/components/ui/PageHeader.tsx` | Fixed (tokens in `globals.css`) |
| `/projects/*` | `ProjectSidebar` links are `< 44px` tall on mobile horizontal strip and lack `scroll-snap` | M | `src/components/projects/ProjectSidebar.tsx` | Fixed (`min-h-[44px]`, `snap-x`, CSS active bar) |
| `All routes` | Below-the-fold sections lack `content-visibility: auto`, and heavy below-fold client trees (`SubsystemSchematic`) are eagerly loaded | M | `src/components/ui/Section.tsx`, `src/components/home/Subsystems.tsx` | Fixed (`belowFold` `content-visibility: auto`, `next/dynamic`) |
| `All routes` | `CookieSettings` modal lacks `max-h-[90svh] overflow-y-auto` on landscape phones; `Button` wraps icon above label | M | `src/components/ui/CookieSettingsDialog.tsx`, `src/components/ui/Button.tsx` | Fixed (`max-h-[90svh]`, inline flex children) |
| `/` | `Slideshow` preloads next image (`new window.Image()`) even under `Save-Data` / slow connections and runs zoom under `(pointer: coarse)` | M | `src/components/ui/Slideshow.tsx` | Fixed (`useMobileHints` gating) |
| `All routes` | `Navbar` links at `768px` are `30–32px` tall (`py-2.5`) | L | `src/components/layout/Navbar.tsx` | Fixed (`min-h-[var(--touch-target)]`) |
| `/contact` | Contact hero pane (`min-h-96`) pushes form down on small phones | L | `src/app/contact/page.tsx` | Fixed (`min-h-64 sm:min-h-80`) |
| `All routes` | `Reveal` uses desktop `24px` Y-offset and `500ms` duration on mobile without shorter mobile tokens or Save-Data gating | L | `src/styles/globals.css`, `src/components/ui/Reveal.tsx` | Fixed (`--dur-reveal: 320ms`, `--reveal-y: 12px`, Save-Data skip) |
| `/` | `Hero` bottom `Scroll` link sits close to `CookieBanner` on initial visit | L | `src/components/home/Hero.tsx` | Fixed (compact banner + `bottom-6` spacing) |

## 2. Lighthouse Mobile Scores (390x844, throttled 4G + slow CPU)

| Route | Perf (Before -> After) | A11y | BP | SEO | LCP (Before -> After) | CLS (Before -> After) | TBT (Before -> After) | Transfer Bytes |
|---|---|---|---|---|---|---|---|---|
| `/` | `69` -> **`100`** | `100` | `96` | `100` | `3745 ms` -> **`925 ms`** | `0.460` -> **`0`** | `42 ms` -> `47 ms` | `374 KB` -> `378 KB` |
| `/blog` | `72` -> **`95`** (`100` prior run) | `100` | `100` | `100` | `3343 ms` -> **`2983 ms`** (`761 ms` prior run) | `0.460` -> **`0`** | `55 ms` -> `48 ms` | `356 KB` -> **`279 KB`** |
| `/contact` | `72` -> **`100`** | `100` | `96` | `100` | `3402 ms` -> **`766 ms`** | `0.444` -> **`0`** | `18 ms` -> `24 ms` | `361 KB` -> **`315 KB`** |

## 3. Client Bundle Chunks (Before vs After)

- **All `.next/static/chunks/*.js` total**: `1.2 MB` -> `1132.5 KB`.
- **Zod removed from global layout (`PreferencesProvider`)**: `111.1 KB` Zod chunk eliminated from `/`, `/blog`, `/members`, `/projects/*`, `/sponsors`, `/cookies`, `/privacy` (remains only on `/contact` per `stack.md`).
- **Framer Motion removed from `Reveal` & `ProjectSidebar` + `SubsystemSchematic` lazy-loaded (`next/dynamic`)**: `142.3 KB` `framer-motion` chunk no longer loaded on `/blog`, `/contact`, `/cookies`, `/privacy`, `/sponsors`, `/projects/*`.

| Rank | Before Chunk (KB) | After Chunk (KB) | Contents |
|---|---|---|---|
| 1 | `2p6dem_sfoof0.js` (`229.0 KB`) | `2p6dem_sfoof0.js` (`229.0 KB`) | `react-dom` |
| 2 | `22wp0ck_3nti3.js` (`177.5 KB`) | `1uer670fqky2t.js` (`167.4 KB`) | `react-dom` / `next` |
| 3 | `0lvrumk9nd9u1.js` (`142.6 KB`) | `3yrqh0wu1d3a6.js` (`142.3 KB`) | `framer-motion` (lazy/interactive routes only) |
| 4 | `02v88cz5jcojl.js` (`120.7 KB`) | `09vufrgdu9klf.js` (`120.8 KB`) | `gsap` (`/members` only) |
| 5 | `0snhhgfq1zcfd.js` (`111.1 KB`) | `0cz1d0mv5g_q7.js` (`110.0 KB`) | Next polyfills (`zod` dropped to `102.7 KB` on `/contact` only) |

## 4. Phase Ledger

- [x] Phase 1: Mobile DOM + Screenshot + Lighthouse + Bundle Audit
- [x] Phase 2: Layout, Viewport, Safe-Area, Touch & Form Fixes
- [x] Phase 3: Mobile Performance (LCP, CLS, JS Split, Video/Motion Gating)
- [x] Phase 4: Mobile Playwright Tests, Screenshots, LHCI & CI Step
- [x] Phase 5: Full Verification & Final Docs Update

## 5. Test on Real Devices by Hand

- **iPhone (Safari / iOS)**: check notch/Dynamic Island safe-area spacing on fixed Navbar and CookieBanner, `100svh` hero height, smooth touch swipe + vertical scroll on Hero slideshow, no input auto-zoom on Contact fields, and real WebKit `iPhone 14` Playwright pass (`npx playwright test tests/mobile --project="iPhone 14"` on macOS/host with WebKit deps).
- **Android phone (Chrome)**: check hardware back gesture vs mobile drawer close, soft keyboard opening on Contact form without hiding the Submit button, and tap-to-play video poster behavior.
- **Slow network (3G / Save-Data enabled)**: confirm Hero renders cleanly without waiting on heavy scripts, slideshow skips next-slide preloading, and engine video stays on poster until tapped.
- **Landscape mode (short viewport)**: confirm Hero text/controls, CookieBanner scroll container, and CookieSettings modal (`max-h-[90svh]`) remain accessible without clipping.
- **Large system text size**: increase OS/browser font scale (130%–150%) and confirm `clamp()` headings, cards, and CookieBanner wrap cleanly without horizontal overflow.
- **Dark mode / high contrast**: site uses pure OLED black (`#000000`) by default; verify browser dark-mode / forced-colors rendering keeps `--accent` (`#ff7a1a`) and `--text` (`#f2f2f2`) legible.
