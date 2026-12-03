# subsystems-section.md — Rocket Subsystems (`#subsystems`) Structure

> Reference: `https://stesrocketry.in/#subsystems` (`src/components/home/Subsystems.tsx`, `src/components/home/SubsystemSchematic.tsx`, `src/components/ui/Tabs.tsx`).

- **Section structure (top to bottom):**
  - `SectionHeading`: eyebrow `Vehicle systems`, `H2` `Rocket *subsystems*`, subtitle `[Subsystems subtitle]`.
  - Interactive `Tabs` container with 6 subsystems (`01 Aerostructure`, `02 Propulsion`, `03 Avionics`, `04 Ground station`, `05 Recovery`, `06 Payload`).
- **Anatomy & components:**
  - **Overview mode (`activeId === null`):** even `3 × 2` desktop grid (`lg:grid-cols-3`, `min-h-60`) with `01`..`06` top-left, `+` top-right, title + tagline bottom-left, and dimmed `SubsystemSchematic` preview bottom-right.
  - **Detail mode (`activeId !== null`):** left `8` cols detail panel (`"All systems ×"` underline button, `.schematic-frame` SVG with registration corner brackets + top-left `FIG. 0N / NAME` caption, synced `[Part N]` hover buttons, `BlockHeading` tagline, and 2-col bullet grid) + right `4` cols vertical tab list.
- **Behavior & motion:**
  - Clicking a card opens its detail view in place (`300ms` crossfade); clicking `"All systems ×"`, the active tab, or pressing `Escape` returns to the `3 × 2` overview.
  - `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` cycle tabs; SVG paths trace in over `1.1s` (`cubic-bezier(0.3, 0.6, 0.2, 1)`, `14ms` stagger); hovered part highlights in `--accent` while others dim to `30%`.
- **Mobile & tablet:**
  - Overview uses `1` col (`< sm`) / `2` cols (`sm`). Open detail spans full width on top, with the 6 tabs in a `2`-col grid below (`< lg`).
