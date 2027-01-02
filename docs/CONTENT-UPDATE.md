# Content Update & Verification Report

Date: 2027-01-02  
Site URL (production build): `https://agnipaksha.space`  
Local verification server: `npx next start -p 3105 -H 127.0.0.1`

---

## Step 1 — Content Mapping & Inventory

| Item | Route | Content file + field | Exists already? |
| :--- | :--- | :--- | :--- |
| Home `#engine` video propellants (`Paraffin and ASA / N₂O hybrid`) | `/` | `src/content/home.ts` → `homeContent.engineShowcase.video.propellants` | yes (updated) |
| Home `#engine` achievement highlight (`Project HyPE` + `L509`) | `/` | `src/content/home.ts` → `homeContent.engineShowcase.achievementHighlight` | add (moved off removed Engine 3) |
| Home `#engine` propulsion cards (`Race 2 Space (Project HyPE)` 7.12 kN & `LASC (L509)` 6.31 kN; removed Engine 3) | `/` | `src/content/home.ts` → `homeContent.engineShowcase.cards`, `EngineCard.status` | yes (updated 3 → 2 cards) |
| Home `#engine` count-up precision, 2-col layout, stray `4 kN` removal, `N₂O` `<sub>2</sub>` rendering | `/` | `src/components/ui/Stat.tsx`, `src/components/home/EngineShowcase.tsx`, `src/components/ui/OptimizedVideo.tsx`, `src/components/ui/ChemicalText.tsx` | yes / add (`ChemicalText.tsx`) |
| Home `Why sponsor us` subtitle & 4 benefit cards | `/` | `src/content/home.ts` → `homeContent.sponsorPitch.subtitle`, `homeContent.sponsorPitch.cards` | yes (updated) |
| Home `Spreading STEM knowledge` 3 outreach items | `/` | `src/content/home.ts` → `homeContent.outreach.items` | yes (updated) |
| Projects category subtitles (`rockets`, `motors`, `engines`; `payload` commented out) & tab-row conditional rendering | `/projects`, `/projects/motors`, `/projects/engines` | `src/content/projects.ts` → `ProjectCategory`, `projectCategories`, `projectItems`; `src/components/projects/ProjectsShell.tsx` | yes (updated) |
| Payload section removal & clean redirect (`/projects/payload` → `/projects`, omitted from nav, footer, and `sitemap.xml`) | `/projects/payload`, `/`, `/sitemap.xml` | `src/app/projects/payload/page.tsx`, `src/content/home.ts` (`nav.links`, `footer.exploreLinks`), `src/app/sitemap.ts` (`STATIC_ROUTES`), `src/content/projects.ts` | yes (updated / commented out) |
| `Project HyPE` engine entry (`slug: "project-hype"`, `Paraffin / N₂O`, `7.12 kN`, `15 s`, 2 highlights) | `/projects/engines` | `src/content/projects.ts` → `projectItems` (`project-hype` replacing `engine-1`); `src/components/projects/ProjectBlueprint.tsx` | yes (replaced `[Engine 1]`) |
| Sponsors `Become a sponsor` subtitle & benefits (shared with `homeContent.sponsorPitch.cards`) | `/sponsors` | `src/content/sponsors.ts` → `sponsorsContent.join.subtitle`, `sponsorsContent.join.benefits` | yes (updated) |
| Members page intro subtitle | `/members` | `src/content/members.ts` → `membersContent.header.subtitle` | yes (updated) |
| Mission Log rows (`HyPE`, `Lakshya A3`) | `/` | `src/content/home.ts` → `homeContent.missionLog.rows` | yes (kept unchanged) |
| `Lakshya A3` & `L509` blueprints and 3D models | `/projects`, `/projects/motors` | `src/content/projects.ts`, `src/content/lakshya-a3.ts`, `src/content/l509.ts` | yes (kept unchanged) |
| Real member leads & department members (names, emails, social links) | `/members` | `src/content/members.ts` → leads & `groups[].members` | yes (kept unchanged) |

---

## Step 3 — Real Browser Verification (Playwright Chromium)

Inspected production build (`NEXT_PUBLIC_SITE_URL=https://agnipaksha.space CI=true npm run build`, served via `npx next start -p 3105 -H 127.0.0.1`) at **1280×800 (desktop)** and **375×812 (mobile)** after scrolling each section into view so `IntersectionObserver` / `Reveal` / `Stat` count-up completed, and re-verified after Payload removal.

| Item | Route | Seen in browser | Screenshot path |
| :--- | :--- | :--- | :--- |
| `#engine` 2-card layout (`7.12 kN` & `6.31 kN`), aligned specs, no `4 kN` / no Engine 3, `N₂O` `<sub>2</sub>` in video caption, card spec & highlight | `/` | yes (1280×800 & 375×812) | `docs/content-screenshots/home-engine-desktop.png`, `docs/content-screenshots/home-engine-mobile.png` |
| `Why sponsor us` subtitle & 4 cards (`01`–`04`) | `/` | yes (1280×800 & 375×812) | `docs/content-screenshots/home-sponsor-pitch-desktop.png`, `docs/content-screenshots/home-sponsor-pitch-mobile.png` |
| `Spreading STEM knowledge` 3 outreach items (`01`–`03`) | `/` | yes (1280×800 & 375×812) | `docs/content-screenshots/home-outreach-desktop.png`, `docs/content-screenshots/home-outreach-mobile.png` |
| Rockets category active subtitle below 3-tab nav (`Rockets`, `Motors`, `Engines` only) + `Lakshya A3` | `/projects` | yes (1280×800 & 375×812) | `docs/content-screenshots/projects-rockets-nav-desktop.png`, `docs/content-screenshots/projects-rockets-nav-mobile.png` |
| Motors category active subtitle below 3-tab nav + `L509` | `/projects/motors` | yes (1280×800 & 375×812) | `docs/content-screenshots/projects-motors-nav-desktop.png`, `docs/content-screenshots/projects-motors-nav-mobile.png` |
| Engines category active subtitle below 3-tab nav | `/projects/engines` | yes (1280×800 & 375×812) | `docs/content-screenshots/projects-engines-nav-desktop.png`, `docs/content-screenshots/projects-engines-nav-mobile.png` |
| `Project HyPE` blueprint (`Paraffin / N₂O` with `<sub>2</sub>`, `7.12 kN`, `15 s`, 2 highlights; `[Engine 1]` gone) | `/projects/engines` | yes (1280×800 & 375×812) | `docs/content-screenshots/projects-engines-hype-desktop.png`, `docs/content-screenshots/projects-engines-hype-mobile.png` |
| Payload removal: nav & footer omit Payload, `sitemap.xml` omits `/projects/payload`, `/projects/payload` redirects cleanly to `/projects` (3 tabs only) | `/`, `/projects/payload`, `/sitemap.xml` | yes (1280×800 & 375×812) | *(Payload screenshots removed; 3-tab layout visible in `projects-rockets-nav-*.png`)* |
| `Become a sponsor` subtitle & 4 shared benefit cards | `/sponsors` | yes (1280×800 & 375×812) | `docs/content-screenshots/sponsors-join-desktop.png`, `docs/content-screenshots/sponsors-join-mobile.png` |
| Members header engineering team intro subtitle | `/members` | yes (1280×800 & 375×812) | `docs/content-screenshots/members-header-desktop.png`, `docs/content-screenshots/members-header-mobile.png` |

### Browser Verification Checks
- **Horizontal overflow:** `scrollWidth === clientWidth` (`1280 === 1280` on desktop; `375 === 375` on mobile) across `/`, `/projects`, `/projects/motors`, `/projects/engines`, `/sponsors`, `/members`.
- **Console / page errors:** `0` console errors and `0` page errors across all checked routes (including `/projects/payload` → `/projects` redirect) on both viewports.
- **Payload removal verification:**
  - `/projects`, `/projects/motors`, and `/projects/engines` render `3` category tabs (`Rockets 2`, `Motors 1`, `Engines 1`) with no `Payload` tab.
  - `/` header navigation and footer `Explore` links contain zero `/projects/payload` links.
  - `/sitemap.xml` returns HTTP `200`, includes `/projects`, `/projects/motors`, and `/projects/engines`, and omits `/projects/payload`.
  - Navigating to `/projects/payload` redirects cleanly to `/projects`.
- **`N₂O` subscript rendering:** `<ChemicalText />` renders `<sub>2</sub>` in DOM (`subs` check confirmed `"2"` inside `<sub>`, zero raw `₂` Unicode characters in rendered `#engine` text and `#project-hype` spec grid).
- **Live site comparison (`https://www.agnipaksha.space`):**
  - **Matching existing data:** All 12 real member names, emails, LinkedIn, and Instagram URLs in `src/content/members.ts` match live `/members`; both Mission Log rows (`July 2026 / HyPE / Race 2 Space / 1st in India and Asia / 8th in the world` and `September 2026 / Lakshya A3 / LASC / 1st in India and Asia / 14th in the world`) match live `/`; `Lakshya A3` (`1886 mm`, `L509`) and `L509` (`882 mm`) match live `/projects` and `/projects/motors`.
  - **Expected diff vs live:** Live `https://www.agnipaksha.space` still serves the pre-update copy (`Engine 3`, `4 kN`, `[Engine 1]`, Payload tab, and the previous `/sponsors` join subtitle) and uses strict nonce-based CSP (`default-src 'self'; script-src 'self' 'nonce-...' 'strict-dynamic'; ...`).

---

## Step 5 — Audit Summary, Test Results & Commit Message

### Placeholder Audit (`npm run check:placeholders`)
- **Before:** `254` placeholders in `src/content`
- **After:** `219` placeholders in `src/content` (`-35` placeholders resolved)
  - `contact.ts`: `5`
  - `home.ts`: `95`
  - `l509.ts`: `1`
  - `lakshya-a3.ts`: `1`
  - `members.ts`: `16`
  - `posts.ts`: `65`
  - `projects.ts`: `32` *(includes commented-out `payload-1` block preserved in source for re-enabling later; `scripts/check-placeholders.ts` scans raw file text)*
  - `sponsors.ts`: `4`

### `L5709` → `L509` Check
- Searched entire repository (`rg -n "L5709" .`): **0 occurrences** of `L5709` found.
- Confirmed `L509` is used consistently across `src/content/home.ts`, `src/content/projects.ts`, `src/content/l509.ts`, and `tests/unit/rocket-model.test.ts`.

### Remaining Missing Content (Intentionally Untouched Placeholders)
- Home `#engine` section subtitle: `"[Engine subtitle]"` (`src/content/home.ts` → `engineShowcase.subtitle`)
- Projects Payload section: commented out in `src/content/projects.ts`, `src/content/home.ts`, `src/app/sitemap.ts`, and redirected at `/projects/payload` until Payload copy/media are ready
- Sponsors header subtitle & empty tier messages: `"[Sponsors Subtitle]"` and `"[Sponsor slots open]"` across all 6 tiers (`src/content/sponsors.ts`)
- Members team lead name & bio: `"[Team Lead Name]"` and `"[Short bio]"` (`src/content/members.ts` → `teamLeadSection.member`)
- Empty member slots & placeholder bios/photos across department groups (`createMemberSlots` and `[Short bio]`/`photoSrc: undefined` in `src/content/members.ts`)
- Home marquee ranks & events: `"[Rank 1]"`–`"[Rank 5]"` and `"[Event · Rocket 1]"`–`"[Event · Rocket 5]"` (`src/content/home.ts` → `marquee`)
- Project images & unfinished items: `"[Image: engine 1]"` (plus `[Rocket 1]`/`[Image: rocket 1]`, commented `[Payload 1]`, `[Subsystems subtitle]`, `[Journal page subtitle]`, `posts.ts` placeholders, `contact.ts` placeholders)

### Full CI Verification Results (Run with `CI=true`, `NEXT_PUBLIC_SITE_URL=https://agnipaksha.space`, without `.env.local`)
`.env.local` was temporarily moved to `.env.local.bak` and restored via shell `trap` after completion.

| Check | Command | Result |
| :--- | :--- | :--- |
| Lint | `CI=true npm run lint` | Passed (exit `0`) |
| Typecheck | `CI=true npx tsc --noEmit` | Passed (exit `0`) |
| Production Build | `CI=true NEXT_PUBLIC_SITE_URL=https://agnipaksha.space npm run build` | Passed (exit `0`, 22/22 static pages generated) |
| Unit Tests | `CI=true npm run test:unit` | Passed: `7/7` files, `53/53` tests |
| Component Tests | `CI=true npm run test:components` | Passed: `7/7` files, `33/33` tests |
| E2E Tests | `CI=true npm run test:e2e` | Passed: `54` passed (`chromium` + `Pixel 7`) |
| Accessibility Tests | `CI=true npm run test:a11y` | Passed: `22` passed (`chromium` + `Pixel 7`) |
| SEO Tests | `CI=true npm run test:seo` | Passed: `26` passed (`chromium` + `Pixel 7`) |
| Security Tests | `CI=true npm run test:security` | Passed: `26` passed (`--workers=1`) |
| Mobile Tests | `CI=true npm run test:mobile` | Passed: `21` passed on `Pixel 7`, `23` skipped (`chromium` desktop project skips mobile-only specs via `test.skip(!isMobileProfile)`) |

### Prepared Commit Message (Not Committed or Pushed)

```text
content: update propulsion, projects, sponsors, and members copy

- Replace [Engine 1] with Project HyPE on /projects/engines and add category subtitles for rockets, motors, and engines
- Hide Payload category for now (commented out in projects/nav/footer/sitemap and redirect /projects/payload to /projects)
- Update home #engine to 2 propulsion cards (Race 2 Space Project HyPE at 7.12 kN and LASC L509 at 6.31 kN), fix Stat count-up precision, remove stray 4 kN label, and add achievementHighlight
- Add <ChemicalText /> helper to render N₂O with HTML <sub>2</sub> across home and project specs
- Update home Why sponsor us, Spreading STEM knowledge, /sponsors join copy (sharing benefit cards), and /members intro subtitle
- Update unit, E2E, mobile, a11y, SEO, and security test suites and document browser + CI verification in docs/CONTENT-UPDATE.md
```
