# sponsor-pitch-section.md — Why Sponsor Us (`#sponsor`) Structure

> Reference: `https://stesrocketry.in/` (`designs/home-page-layout.md` Section 8).

- **Section structure (top to bottom):**
  - `SectionHeading`: eyebrow `Partners`, `H2` `Why sponsor *us*`, subtitle `[Sponsor tagline]`.
  - 4-item `NumberedItem` grid (`01`–`04`).
  - Action row below the grid.
- **Anatomy & components:**
  - 4 `NumberedItem` cards (`01 Brand visibility`, `02 Industry leadership`, `03 Talent pipeline`, `04 Recognition`), each with `number`, uppercase `title`, and 1-line placeholder description.
  - Action row: primary `Button` (`Partner with us →` -> `/contact`) and secondary `Button` (`Our sponsors` -> `/sponsors`).
- **Behavior & motion:**
  - `Reveal` (`24px`, `500ms`, `80ms` stagger) on heading, cards, and action row; `NumberedItem` (`Card variant="interactive"`) highlights border to `--accent` on hover.
- **Mobile & tablet:**
  - Grid scales `1` col (`< sm`) -> `2` cols (`sm`) -> `4` cols (`lg`).
