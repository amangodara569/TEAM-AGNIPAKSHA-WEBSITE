# sponsors-page.md — Sponsors (`/sponsors`) Structure

> Reference: `https://stesrocketry.in/sponsors/sponsors` (structure only; sponsor item slots left empty).

- **Page structure (top to bottom):**
  1. `PageHeader`: back link (`Back to home`), eyebrow (`[Team Name] / Partners`), H1 (`*Sponsors*`), subtitle (`[Sponsors Subtitle]`).
  2. **6 Sponsor Tier Sections:** `01 Platinum` (`#platinum`), `02 Gold` (`#gold`), `03 Silver` (`#silver`), `04 Bronze` (`#bronze`), `05 Entry level` (`#entry-level`), `06 Mentors` (`#mentors`).
  3. **Become a sponsor (`#join`):** `SectionHeading` (`Partner` / `Become a *sponsor*`, subtitle), 4 numbered benefit cards (`01`–`04`: Brand visibility, Industry leadership, Talent pipeline, Recognition), and action row (`Partner with us` -> `/contact` + `[Email]`).
  4. **Global `Footer`:** rendered automatically from `src/app/layout.tsx`.
- **Tier layout & cards:**
  - Desktop (`>= md`): left metadata column (`01`..`06` + H2 tier title) + right grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, `gap-6`).
  - Card anatomy (when populated): `3/2` surface tile + name + external arrow (`rel="noopener noreferrer"`). Currently all tier `items` arrays are empty (`items: []`), displaying a clean empty-state container.
- **Motion:**
  - `Reveal` (`24px`, `500ms`, `120ms` stagger) on tier rows, benefit items, and action row.
