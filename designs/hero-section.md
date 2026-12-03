# hero-section.md — Hero (`#top`) Structure

> Reference: `https://stesrocketry.in/` (`src/components/home/Hero.tsx`, `src/components/ui/Slideshow.tsx`).

- **Section structure (top to bottom):**
  - Full-screen `Section` (`id="top"`, `fullBleed`, `min-h-screen`), overlapped at top by fixed `88px` `Navbar`.
  - Background: `Slideshow` of 6 placeholder slides (`Hero Image 1..6`) with 3-way OLED black gradient overlay (`.hero-overlay`).
  - Foreground (`Container`): `[Team Name]` kicker + live `01 / 06` counter, `H1` `[Hero Headline]`, subline `[Hero Subline]`, primary `Button` (`Explore →` -> `#log`).
  - Bottom-right: `Scroll` indicator link (`#mission`, `min-h-11` tap target) with gentle bounce.
- **Behavior & motion:**
  - `7000ms` autoplay (`setInterval` + cleanup), `1100ms` crossfade, subtle Ken Burns zoom (`1.05 -> 1.0` over `7s`), pauses on hover and when `document.hidden`, restarts timer after manual switch.
  - Manual controls: prev/next icon `Button`s, 6 bottom progress tabs, touch swipe (`>= 40px`), `ArrowLeft`/`ArrowRight` keys, `aria-live="polite"`.
  - `Reveal` stagger (`120ms`) on kicker, headline, subline, CTA; `prefers-reduced-motion` disables autoplay, zoom, and bounce.
- **Mobile & tablet:**
  - `100vh` layout scales cleanly across `375px`, `768px`, and `1280px` with `Container` side padding.
