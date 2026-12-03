# engine-section.md — Propulsion / Engine Showcase (`#engine`) Structure

> Reference: `https://stesrocketry.in/#engine` (`src/components/home/EngineShowcase.tsx`, `src/components/ui/OptimizedVideo.tsx`).

- **Section structure (top to bottom):**
  - `SectionHeading`: eyebrow `Propulsion`, `H2` `Inside *HyPE* our first Hybrid engine`, subtitle `[Engine subtitle]`.
  - Full-width `OptimizedVideo` player (`21 / 8` aspect ratio, `muted loop playsInline preload="none"`).
  - 3-column grid of engine generation `Card`s (`Foundation`, `Flown`, `In development`), plus optional achievement highlight line below.
- **Anatomy & components:**
  - `OptimizedVideo`: `.engine-overlay` dark gradient, bottom-left caption (`Static fire` + `[Propellants]`), bottom-right `Sound off / Sound on` toggle button, and `ImagePlaceholder` fallback when `prefers-reduced-motion` is enabled or no video source is set.
  - Engine `Card`s: header (`Name` + status `Badge`), `Stat` with `countUp` (`1500ms` cubic ease-out, `tabular-nums`), thrust progress bar (`PEAK THRUST` / `4 kN` reference scale), and 2-column `<dl>` spec grid (`Burn time`, `Impulse`, `Role`/`Build`, `Alloy`).
- **Behavior & motion:**
  - `IntersectionObserver` (`>= 25%` visible) plays video in view and pauses off-screen or when `document.hidden`.
  - `Reveal` (`24px`, `500ms`, `120ms` stagger) on video and cards; `Stat` count-up triggers once on scroll into view.
- **Mobile & tablet:**
  - Cards stack `1`-col on `< md` (`grid-cols-1 md:grid-cols-3`).
