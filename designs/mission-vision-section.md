# mission-vision-section.md — Mission & Vision (`#mission`) Structure

> Reference: `https://stesrocketry.in/#mission` (`src/components/home/MissionVision.tsx`).

- **Section structure (top to bottom):**
  - `SectionHeading`: eyebrow `Who we are` (with diamond marker + rule line), `H2` `Mission & *Vision*`.
  - Desktop (`>= lg`): 2-column grid (`5` cols image stack left, `7` cols statement blocks right), vertically centered.
- **Anatomy & components:**
  - Left image stack: `4 / 5` primary `ImagePlaceholder` (`[Image: team watching launch]`) + `4 / 3` inset `ImagePlaceholder` (`[Image: team group photo]`) overlapping bottom-right corner with `ring-4 ring-bg` + `border-border`.
  - Right column: `Mission` and `Vision` blocks using `BlockHeading` + 2 paragraphs (`font-display` lead in `text-text`, sub-paragraph in `text-muted`). Second block (`Vision`) indents on desktop (`lg:ml-16`).
- **Behavior & motion:**
  - `Reveal` (`24px`, `500ms`, `120ms` stagger) on heading, image stack, Mission, and Vision. Parallax / image hover: **none**.
  - Hero `Scroll` cue scrolls smoothly to `#mission` with `scroll-padding-top: 6rem` clearing the fixed navbar.
- **Mobile & tablet:**
  - Stacks to `1` column (`< lg`), image stack on top (`mb-12`), `Vision` indent resets to `0`.
