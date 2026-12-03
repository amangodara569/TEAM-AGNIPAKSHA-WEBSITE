# marquee-section.md — Achievements Marquee Structure

> Reference: `https://stesrocketry.in/` (`src/components/home/Marquee.tsx`, `src/components/ui/Marquee.tsx`).

- **Section structure:**
  - Full-bleed `Section` (`fullBleed`, `py-0`) placed immediately below `Journal`.
  - Single horizontal strip (`border-y border-border`, `bg-bg`, `py-4`, `overflow-hidden`) containing 5 `MarqueeItem` entries (`[Rank N]` + `[Event · Rocket N]`) from `src/content/home.ts`.
- **Anatomy & components:**
  - Each item renders `font-display` uppercase text (`highlight` in `text-text`, `caption` in `text-muted`) separated by a `3px`/`4px` dot (`bg-border`).
  - Track is duplicated once (`aria-hidden` on the clone) so `translateX(0 -> -50%)` loops seamlessly without a gap.
- **Behavior & motion:**
  - CSS `@keyframes marquee`: `70s` (`--marquee-speed`), `linear`, `infinite`.
  - Pauses on hover (`.marquee-root:hover .marquee-track { animation-play-state: paused }`). Edge fade mask: **none**.
  - Under `prefers-reduced-motion: reduce`, `useReducedMotion()` renders a static wrapped flex row without duplication or animation.
- **Mobile & tablet:**
  - Identical strip padding, typography, and speed across `375px`, `768px`, and `1280px`.
