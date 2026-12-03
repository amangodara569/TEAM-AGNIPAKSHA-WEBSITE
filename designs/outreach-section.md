# outreach-section.md — Outreach (`#outreach`) Structure

> Reference: `https://stesrocketry.in/` (`designs/home-page-layout.md` Section 9).

- **Section structure (top to bottom):**
  - `SectionHeading`: eyebrow `Outreach`, `H2` `Spreading STEM *knowledge*`.
  - 3 large numbered blocks (`01`–`03`) arranged in a responsive grid (`grid-cols-1 md:grid-cols-3`, `gap-6`).
- **Anatomy & components:**
  - Each block uses `NumberedItem` (or `Card` + `BlockHeading`): large `01`..`03` numeral in `font-mono text-accent`, `H3` title (`Junior high schools`, `STEM events`, `Recruitment drives`), and 1-line placeholder summary (`[Outreach description]`).
- **Behavior & motion:**
  - `Reveal` (`24px`, `500ms`, `120ms` stagger) on the heading and each of the 3 numbered blocks; `prefers-reduced-motion` skips translation/fade.
- **Mobile & tablet:**
  - Stacks `1` col on `< md` (`375px`), expanding to `3` columns on `>= md` (`768px`, `1280px`).
