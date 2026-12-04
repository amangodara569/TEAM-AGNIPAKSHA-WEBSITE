# Automated Test Plan

## 1. Routes & API

| Item | What Must Be Tested | Test Types | Priority |
| --- | --- | --- | --- |
| `/` (`src/app/page.tsx`) | Status 200, single `h1`, hero slideshow & CTAs, no horizontal overflow (375/768/1280), axe, SEO meta, LCP/CLS/TBT | e2e, a11y, SEO, performance, security | P0 |
| `/blog` (`src/app/blog/page.tsx`) | Status 200, single `h1`, `/blog#post-3` deep-link scroll, Article JSON-LD, axe, SEO, Lighthouse | e2e, a11y, SEO, performance, security | P0 |
| `/contact` (`src/app/contact/page.tsx`) | Status 200, single `h1`, form validation/submit/double-submit, axe, SEO, Lighthouse | e2e, a11y, SEO, performance, security | P0 |
| `/members` (`src/app/members/page.tsx`) | Status 200, single `h1`, track/member rendering, responsive layout, axe, SEO | e2e, a11y, SEO, security | P1 |
| `/projects` (`src/app/projects/page.tsx`) | Status 200, single `h1`, sidebar anchor scrollspy & links, responsive layout, axe, SEO | e2e, a11y, SEO, security | P0 |
| `/projects/engines` | Status 200, single `h1`, engine blueprint rendering, sidebar links, axe, SEO | e2e, a11y, SEO, security | P1 |
| `/projects/motors` | Status 200, single `h1`, motor blueprint rendering, sidebar links, axe, SEO | e2e, a11y, SEO, security | P1 |
| `/projects/payload` | Status 200, single `h1`, payload blueprint rendering, sidebar links, axe, SEO | e2e, a11y, SEO, security | P1 |
| `/sponsors` (`src/app/sponsors/page.tsx`) | Status 200, single `h1`, sponsor tiers/logos, responsive layout, axe, SEO | e2e, a11y, SEO, security | P1 |
| `POST /api/contact` (`src/app/api/contact/route.ts`) | Valid payload 200, missing/invalid fields 400, oversized body, wrong method 405, Origin/rate-limit/no stack trace | unit, e2e, security | P0 |
| 404 / Error boundary / `/sitemap.xml` / `/robots.txt` | Unknown route returns 404 page, runtime error renders fallback, valid XML/robots | e2e, SEO, security | P0 |

## 2. Shared `ui/` Components (`src/components/ui/`)

| Component | What Must Be Tested | Test Types | Priority |
| --- | --- | --- | --- |
| `Button` | Variants, `<button>` vs `<a href>`, disabled state, accessible name | component | P0 |
| `NavLink` | Active state styling, `aria-current`, href rendering | component | P0 |
| `Input`, `Textarea` | Label association, error text via `aria-describedby`, disabled/required | component | P0 |
| `Tabs` | Click tab switches panel, Left/Right arrow keyboard nav, ARIA roles | component | P0 |
| `Accordion` | Toggle expand/collapse, `aria-expanded`, keyboard Enter/Space | component | P0 |
| `Slideshow` | Fake-timer autoplay, prev/next, keyboard arrows, swipe, hover pause, timer reset | component | P0 |
| `Stat` | Count-up finishes at target value, respects reduced motion | component | P1 |
| `Marquee` | Renders items, respects reduced motion | component | P1 |
| `Reveal` | Renders children, skips motion under `prefers-reduced-motion` | component | P1 |
| `ImagePlaceholder` | Renders alt text and `aria-label` / accessible role | component | P1 |
| `Card`, `Badge`, `Container`, `Section` | Renders children, variant props, semantic elements | component | P2 |
| `BlockHeading`, `PageHeader`, `SectionHeading`, `NumberedItem` | Heading hierarchy, eyebrow/title/subtitle rendering | component | P1 |
| `IconLink`, `MemberCard`, `PostCard`, `PostBody`, `OptimizedVideo` | Links/rel attributes, card content, lazy video attributes | component | P1 |

## 3. Section, Layout & Feature Components

| Component | What Must Be Tested | Test Types | Priority |
| --- | --- | --- | --- |
| `Navbar`, `Footer` | Links/anchors, Projects dropdown, mobile menu Escape close, footer link integrity | component, e2e, a11y | P0 |
| `ContactForm` | Idle, client/server validation error, loading, success/failure states, double-submit | component, e2e, a11y | P0 |
| `Hero`, `MissionVision`, `Journal`, `MissionLog`, `EngineShowcase` | Content rendering, `#log`/`#mission` anchors, `/blog#post-*` links | component, e2e | P0 |
| `Subsystems`, `SubsystemSchematic`, `SponsorPitch`, `Outreach`, `AboutFaq`, `CtaBand` | Data rendering, tabs/FAQ interaction, CTA links | component, e2e | P1 |
| `MembersView`, `MemberTrack`, `ProjectBlueprint`, `ProjectSidebar`, `ProjectsShell` | Track/project data rendering, sidebar anchor links | component, e2e | P1 |

## 4. Hooks, `lib/`, Content Modules & Middleware

| Module | What Must Be Tested | Test Types | Priority |
| --- | --- | --- | --- |
| Hooks (`src/hooks/`) | None present in `src/` | — | — |
| `src/lib/validation/` & `src/lib/env.ts` | Currently missing (add tests once created or test current `POST /api/contact` validation) | unit, security | P0 |
| `src/lib/utils.ts`, `src/lib/constants.ts`, `src/lib/gsap.ts` | Utility outputs (`cn`, etc.), site constants, GSAP registration | unit | P1 |
| `src/content/posts.ts` | Unique slugs & IDs, required `title`/`category`/`excerpt`, `getPosts()` shape | unit | P0 |
| `src/content/{home,projects,members,sponsors,contact}.ts` | Non-empty required fields, unique IDs/slugs, valid internal hrefs | unit | P1 |
| `src/proxy.ts` (middleware) | Currently missing; test security headers, method/Origin/scanner-probe behavior | security | P0 |

## 5. Coverage Targets

| Scope | Target | Notes |
| --- | --- | --- |
| `src/lib/validation` & `src/lib/security` | 95%+ | Focus on error branches and malformed inputs |
| `src/components/ui/` | 85%+ | Cover all variants, keyboard/ARIA, reduced motion |
| Overall (`src/`) | 80%+ | Measured via Vitest `v8` coverage |
