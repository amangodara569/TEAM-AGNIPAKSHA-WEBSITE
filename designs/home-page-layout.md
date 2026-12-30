# home-page-layout.md — Home Page Structure

Every button, link, card, badge, heading and stat = a shared `ui/` component from `theme.md`. No section-specific styling.

> Reference: https://stesrocketry.in/ (REA reads it; we only copy STRUCTURE).
> Rule: no real brand text/photos. Use placeholders. Notation: `[Team Logo]`, `[Team Name]`, `[Rocket 1]`, `[Image: description]`, `[Stat Value]`.
> Text lives in `src/content/home.ts`. One component per section in `src/components/home/`.
> Headings below keep the original wording style; italic *word* = accent-colored `<em>` (see theme.md).

## Order of sections (top → bottom)
| # | Section | Component | Anchor id |
|---|---|---|---|
| 0 | Navbar | `layout/Navbar` | – |
| 1 | Hero | `home/Hero` | `top` |
| 2 | Mission & Vision | `home/MissionVision` | `mission` |
| – | Journal (blog cards): removed from the page, component kept | `home/Journal` | `journal` |
| 4 | Achievements marquee | `home/Marquee` | – |
| 5 | Mission Log (table) | `home/MissionLog` | `log` |
| 6 | Engine showcase | `home/EngineShowcase` | `engine` |
| – | Rocket subsystems: removed from the page, component kept | `home/Subsystems` | `subsystems` |
| 8 | Why sponsor us | `home/SponsorPitch` | `sponsor` |
| 9 | Outreach | `home/Outreach` | `outreach` |
| 10 | About + FAQ | `home/AboutFaq` | `about` |
| 11 | Final CTA band | `home/CtaBand` | – |
| 12 | Footer | `layout/Footer` | – |

---

## 0. Navbar (fixed top, 88px height)
- Header bar: fixed top (`height: 88px`, `z-index: 50`), horizontal gutter `clamp(20px, 7vw, 140px)`, dissolving bottom-edge blur mask (`rgba(5,5,6,0.7)` at top, `rgba(5,5,6,0.88)` when scrolled).
- Left: `[Team Logo]` (links to `/`).
- Right-aligned desktop nav (`>= md`): `Michroma` (`font-display`), uppercase, `~10px`, `letter-spacing: 0.11em`, `2px` underline on hover/active. Links: Home · Projects (hover/click/focus dropdown: Rockets, Motors, Engines, Payload) · Sponsors · Members · Contact Us.
- Mobile (`< md`): native `<button>` hamburger (`44px` tap target) → right slide-over drawer (`width: min(320px, 82vw)`) with backdrop overlay, Home, Projects (and sublinks), Sponsors, Members, Contact Us.
- Links only for now (pages built later; use `#` or `/route` placeholders).

## 1. Hero (full screen, 100vh)
- Background: slideshow of 6 images `[Image: hero 1..6]`, dark overlay for text contrast.
- Top-left small label: `[Team Name]` + counter `01 / 06` (updates with slide).
- Big H1: `[Hero Headline]` (2–4 words).
- Sub line: `[Hero Subline]`.
- Button: `Explore →` (scrolls to `#log`).
- Manual controls: previous/next arrows, clickable counter or dots, swipe on mobile, keyboard arrows (VERIFY exact controls on live site: 6 bottom progress dots; no prev/next arrows, counter click, swipe, or keyboard on live site).
- Bottom: `Scroll` indicator (scrolls to `#mission`).

## 2. Mission & Vision (`#mission`)
- Eyebrow: `Who we are`. H2: `Mission & *Vision*`.
- Left/top: image `[Image: team watching launch]`. Second image `[Image: team group photo]`.
- Block "Mission": H3 + 2 short paragraphs `[Mission text 1/2]`.
- Block "Vision": H3 + 2 short paragraphs `[Vision text 1/2]`.

## 3. Journal
- Eyebrow `Journal`. H2: `Notes from the *build*`. Right link: `All posts →`.
- 7 cards (grid or horizontal scroll, VERIFY). Each card: category tag (Launch, Avionics, Ground systems, Recovery, Payload, Team, Payload) · title `[Post Title]` · 1–2 line excerpt `[Post excerpt]` · `Read` link.
- Card 4 (Recovery) shows two stat chips: `[Stat Value][unit] main` and `[Stat Value][unit] drogue`.

## 4. Marquee strip
- Single horizontal line of 5 highlight items separated by dots. Format: **bold highlight** + small muted caption. Example shape: `**[Rank]** [Event · Rocket]`.
- Content is duplicated once so the loop is seamless.

## 5. Mission Log (`#log`)
- Eyebrow `Since [Year]`. H2: `Mission *Log*`. Sub: `[Mission log subtitle]`.
- Two info cards (side by side): `[Competition 1 name]` + `[Location]` + description; `[Competition 2 name]` + `[Location]` + description.
- Table columns: **Year · Vehicle · Competition · Result**.
  - Row 0 (non-link, "Start"): `[Year]` · `[Foundation phase]` · `[Short note]` · badge `Start`.
  - Rows 1–8 (links): `[Year]` · `[Rocket N]` · `[Competition · teams count]` · result `**[Rank]** [World/Asia note]` · thumbnail `[Image: rocket N]` · arrow `→`. Each links to `/projects#rocket-n`.
- Legend under table: two colored dots → "Best results: top 5 or national first" / "Mid-table: top 10 or regional best".

## 6. Engine showcase (`#engine`)
- Eyebrow `Propulsion`. H2: `Inside our liquid *engine*`. Sub: `[Engine subtitle]`.
- Left/top: video player `[Video: static fire test]` with caption `Static fire` + `[Propellants]`.
- 3 engine cards (Foundation / Flown / In development). Each card:
  - Name `[Engine N]` + status badge.
  - Big number `[Thrust]` + `kN` + label `PEAK THRUST`.
  - Stat grid (2 cols): Burn time · Impulse or Role · (card 3 only) Build · Alloy.
- Card 3 extra highlight line: `[Achievement highlight]`.

## 7. Rocket subsystems (`#subsystems`)
- Eyebrow `Vehicle systems`. H2: `Rocket *subsystems*`. Sub: `[Subsystems subtitle]`.
- Tab list (6): 01 Aerostructure · 02 Propulsion · 03 Avionics · 04 Ground station · 05 Recovery · 06 Payload. Each tab: number + name + 3–5 word tagline.
- Active panel (two columns):
  - Left: SVG schematic with caption `FIG. 0N / NAME` and a toggle `All systems ×`. Schematic has labeled parts (see features file).
  - Right: tagline H3 + 3–4 bullets `[Bullet text]` (key terms bold).

## 8. Why sponsor us (`#sponsor`)
- Eyebrow `Partners`. H2: `Why sponsor *us*`. Sub: `[Sponsor tagline]`.
- 4 numbered cards (01–04): Brand visibility · Industry leadership · Talent pipeline · Recognition. Each: title + 1 line.
- Buttons: `Partner with us →` (contact page), `Our sponsors` (sponsors page).

## 9. Outreach (`#outreach`)
- Eyebrow `Outreach`. H2: `Spreading STEM *knowledge*`.
- 3 big numbered blocks (01–03): Junior high schools · STEM events · Recruitment drives. Each: H3 + 1 line.

## 10. About + FAQ (`#about`)
- Eyebrow `About`. H2: `About [Team Name] *Rocketry*`.
- 7 Q&A items (question bold, answer below): What is the team? · Is it the best in the country? · Which rockets built? · What engines/motors? · What avionics/payloads? · Which competitions? · How to join/sponsor/contact?
- Answers use `[Answer text]` placeholders.

## 11. CTA band
- Big text: `Don't just watch history. *Become a part of it.*` (placeholder wording ok).
- Button: `Get in touch →`.

## 12. Footer
- Col 1: `[Team Logo]` + 1–2 line description.
- Col 2 "Explore": Projects, Motors, Engines, Payload, Journal, Sponsors, Members.
- Col 3 "Contact": `[Email]`, `Contact form` link.
- Col 4 "Follow": Instagram, YouTube, LinkedIn (icons + text, `#` links).
- Bottom bar: `© [Year] [Team Name]` + `Back to top ↑`.
