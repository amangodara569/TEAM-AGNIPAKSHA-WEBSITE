# mission-log-section.md — Mission Log (`#log`) Structure

> Reference: `https://stesrocketry.in/#log` (`src/components/home/MissionLog.tsx`).

- **Section structure (top to bottom):**
  - `SectionHeading`: eyebrow `Since [Year]`, `H2` `Mission *Log*`, subtitle `[Mission log subtitle]`.
  - 2 side-by-side competition info `Card`s (`md:grid-cols-2`, `gap-3`) with competition name, location `Badge`, and description.
  - 3-row competition table (`rocket-1`..`rocket-3`, linking to `/projects#${row.slug}`), followed by a 2-dot legend (`best` in `bg-accent` vs `mid` in `bg-muted`).
- **Anatomy & components:**
  - Desktop (`>= md`): 12-col table header (`Year`, `Vehicle`, `Competition`, `Result`) + 3 interactive rows.
  - Each row shows year, uppercase vehicle name, competition string, rank + note, hover-revealed `16/9` `ImagePlaceholder`, and `ArrowRight` icon.
- **Behavior & motion:**
  - `Reveal` (`24px`, `500ms`, `80ms` stagger) on cards and rows.
  - Row hover: subtle surface tint, `2px` `--accent` bottom rule draws left-to-right (`500ms`), vehicle name & arrow nudge right, and thumbnail fades in (`opacity 0 -> 1`).
- **Mobile & tablet:**
  - Info cards stack `1`-col on `< md`; table header & hover thumbnail hide on `< md`, collapsing each row into a clean stacked layout.
