# home-page-features-and-animations.md

> Items tagged **(VERIFY)** are inferred from page structure. REA must open the live site, watch it, inspect in DevTools (Elements → Animations / Computed), then write the REAL values (duration, easing, delay, distance, colors) into this file under "Verified values". Only then code it.
> Tools: Framer Motion + Tailwind. Respect `prefers-reduced-motion`. Animate only `transform` and `opacity` (fast, no layout jump).

## Global

| Feature       | Behavior                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Smooth scroll | Anchor links (`#log`, `#mission`) scroll smoothly. Offset by navbar height.                                              |
| Scroll reveal | Every section heading, card, row fades up (opacity 0→1, y 24→0), once, when 20% visible. Cards in a group stagger ~80ms. |
| Accent word   | `<em>` words in H2 are italic + accent color.                                                                            |
| Navbar        | Fixed. Transparent at top; after small scroll gets dark blurred background + border (VERIFY). Active link highlighted.   |
| Section order | Matches `home-page-layout.md`.                                                                                           |
| Responsive    | Mobile first; hamburger under `md`.                                                                                      |

## 0. Navbar

- Header backdrop: dissolving gradient mask (`backdrop-filter: blur(18px) saturate(150%)`), transitions from `rgba(5,5,6,0.7)` to `rgba(5,5,6,0.88)` after `24px` scroll (`300ms ease`).
- Nav links: `2px` bottom underline scales `X(0 -> 1)` from left (`250ms ease`).
- Projects dropdown: opens on hover (desktop) / click or Enter/Space (keyboard & mobile), `opacity 0 -> 1` and `translateY(6px -> 0)` (`200ms`), `backdrop-filter: blur(22px)`, closes on outside click or `Escape`.
- Mobile menu: right slide-in drawer (`350ms ease`) + backdrop overlay (`300ms`), body scroll locked, closes on `Escape`, overlay click, or link click.

## 1. Hero

- **Slideshow (`ui/Slideshow`):** 6 images, autoplay every ~7s (verified on live site), crossfade (~0.9s–1.3s). Pause when tab hidden.
- **Manual switching:** prev/next arrows (and dots/counter if the live site has them; live site has 6 bottom progress dots), touch swipe on mobile, left/right arrow keys. (VERIFY controls)
- **Autoplay behavior:** pauses on hover and when the tab is hidden. After a manual switch, the autoplay timer restarts so the slide is not skipped instantly. (VERIFY)
- **Preload:** next slide image is preloaded before the switch; first image `priority`, others lazy.
- **Slow zoom:** active image scales 1 → ~1.08 over its display time (Ken Burns, VERIFY).
- **Counter:** `01 / 06` updates in sync; number change has small slide/fade (VERIFY).
- **Text intro:** label, H1, subline, button reveal in sequence on page load (stagger ~120ms, fade up). H1 may reveal per line/word (VERIFY).
- **Explore button:** arrow nudges right on hover; click smooth-scrolls to `#log`.
- **Scroll indicator:** small animated line/dot loops downward (bounce); click scrolls to `#mission`.
- **Preload:** first image `priority`; others lazy.

## 2. Mission & Vision

- Two images reveal with fade/slide; may have slight parallax on scroll (VERIFY).
- Text blocks reveal in stagger.

## 3. Journal

- Cards stagger in. Hover: border/accent shift, `Read` arrow moves right, slight lift (VERIFY).
- If horizontal scroll: drag/scroll-snap on mobile (VERIFY layout).

## 4. Marquee

- Infinite left-moving loop using CSS `translateX(0 → -50%)` on a duplicated track, linear, ~40s (VERIFY).
- Pauses on hover (VERIFY). Edge fade mask left/right (VERIFY).

## 5. Mission Log

- Rows reveal in stagger.
- Row hover: background tint, arrow `→` shifts right, thumbnail appears or brightens (VERIFY: image reveal on hover vs always visible).
- Each row is a link to `/projects#rocket-n`.
- Mobile: table collapses to stacked cards.

## 6. Engine showcase

- Video: autoplay muted loop only when in view (IntersectionObserver); pause when out of view. Poster shown first.
- **Count-up** on big thrust numbers when visible (0 → value, ~1.2s, ease-out) (VERIFY).
- Status badges: colored by state (Foundation / Flown / In development).
- Cards stagger in; hover lifts border to accent.

## 7. Subsystems (most complex, build carefully)

- **Tabs:** click tab → panel crossfades (~300ms). Active tab gets accent number + underline/indicator that slides (VERIFY). Keyboard: arrow keys switch tabs.
- **SVG schematic:** line-art per subsystem (6 SVGs). Parts drawn with stroke; labels (e.g. NOSECONE, AVIONICS BAY…) are placeholders `[Part 1..N]`.
  - On tab change, strokes draw in (stroke-dashoffset) (VERIFY).
  - Hover a label/part → highlights that part, dims others (VERIFY).
- **"All systems ×" toggle:** shows/hides all subsystem parts overlay (VERIFY exact behavior in browser, record here).
- Bullets fade-stagger on tab change.
- Placeholder SVG for now: simple rocket outline with `[Part N]` labels; replace later.

## 8. Sponsor pitch

- 4 numbered cards stagger; number turns accent on hover.
- Two buttons: primary filled, secondary outline; arrow nudge on hover.

## 9. Outreach

- Big numerals 01–03 fade up in stagger; optional line draw between blocks (VERIFY).

## 10. About + FAQ

- Static list or accordion (VERIFY). If accordion: one open at a time, height animates, `+`/`−` rotates.
- Add FAQ JSON-LD schema later in Phase 3 (SEO).

## 11. CTA band

- Text reveals on scroll; button arrow nudge on hover.

## 12. Footer

- Links hover → accent. `Back to top ↑` smooth-scrolls to top.

## Verified values (REA fills this; agent reads before coding)

```
hero interval: 7000ms   hero fade: 900ms-1300ms ease   zoom scale: 1.05 -> 1.0 (7000ms ease-out)
hero overlay: 3-way dark gradient (top/bottom/left rgba(5,5,6,0.6..0.88))
hero controls: 6 bottom progress dots (no prev/next arrows, no counter click, no swipe/keyboard on live site; timer restarts on dot click; no hover pause on live site)
hero targets: Explore -> #log, Scroll cue -> #mission, fixed 88px navbar overlaps hero
mission layout: 2-col (4fr 7fr) desktop, 1-col <860px; 4/5 photo + 4/3 bottom-right inset (58% desktop, 54% mobile); Vision indented on desktop
mission motion: Reveal stagger 120ms on heading, image stack, Mission, Vision; no parallax or image hover effect; bg-bg
journal layout: 12-col bento grid desktop (feat 6x3, a/b 3x2, wide 6x1, c/d/e 4x2), 6-col tablet, 1-col mobile; no horizontal scroll
journal hover: border highlight, 4px lift, Read arrow nudge, image scale 1.07 (400-550ms)
journal categories: Launch, Avionics, Ground systems, Recovery, Payload, Team, Payload -> /blog#slug
reveal distance: 24px   reveal duration: 500ms   stagger: 120ms
marquee speed: 70s      marquee motion: translateX(0 -> -50%) linear infinite, pause on hover, edge fade: none
marquee strip: full-bleed bg-bg, 1px top/bottom border, py-4, 3px dot separator, same across 1280/768/375
footer layout: bg-bg, 1px top border, 4-col desktop (4.4fr + 2.2fr x 3), 2-col tablet, 1-col mobile; bottom bar with copyright + Back to top
footer motion: Reveal on grid; link hover muted -> text + slight nudge; Back to top smooth-scrolls to #top
footer wordmark: full-width above copyright bar, font-display, 6.3vw, gradient text/20 -> transparent, no motion
missionlog layout: 2-col info cards (1-col mobile); 5-col table desktop (Year, Vehicle, Competition, Result, Thumbnail+Arrow), stacked mobile (<768px)
missionlog hover: accent bottom rule, name+arrow nudge (500-700ms), thumbnail reveals on hover; 2-dot legend; Reveal stagger 120ms
engine layout: full-width video (21/8 desktop, 16/10 mobile) above 3-col cards (1-col <768px), bg-bg
engine video: muted loop playsInline, no native controls, bottom/left dark gradient + caption
engine cards: header (name + status Badge), tabular-nums thrust count-up, bar + PEAK THRUST / 4 kN scale, 2-col specs, card 3 highlight
count-up duration: 1500ms (cubic ease-out, 300ms delay)
tab change duration: 300ms-650ms cubic-bezier(0.2, 0.8, 0.2, 1)   navbar scroll threshold: 24px
navbar dropdown: 200ms   navbar underline: 250ms   navbar drawer: 350ms
FAQ type (static/accordion): ?
Journal layout (grid/scroll): ?
All-systems toggle behavior: starts as 6-card bento overview; clicking a card opens its detail panel in place (left 8 cols detail, right 4 cols vertical tabs); "All systems x" / Escape / active tab returns to 6-card overview
```

## Done checklist (tick per section)
- [x] Navbar  - [x] Hero  - [x] Mission&Vision  - [x] Journal  - [x] Marquee  - [x] MissionLog
- [x] Engine  - [x] Subsystems  - [x] Sponsor  - [x] Outreach  - [x] AboutFaq  - [x] CtaBand  - [x] Footer  - [x] Blog page

- [x] Navbar - [x] Hero - [x] Mission&Vision - [x] Journal - [x] Marquee - [x] MissionLog
- [x] Engine - [x] Subsystems - [ ] Sponsor - [ ] Outreach - [ ] AboutFaq - [ ] CtaBand - [x] Footer - [x] Blog page
