# journal-section.md — Journal (`#journal`) Structure

> Reference: `https://stesrocketry.in/` (`src/components/home/Journal.tsx`, `src/content/posts.ts`).

- **Section structure (top to bottom):**
  - Header row: `SectionHeading` (`Journal` / `Notes from the *build*`) + right-aligned `Button` (`variant="link"`, `All posts →` -> `/blog`).
  - 7 `PostCard` items sourced from `getPosts()` in `src/content/posts.ts`, each linking to `/blog#${post.slug}`.
- **Anatomy & components:**
  - Desktop (`>= lg`): 12-col bento grid (`feat` 6×3, `a`/`b` 3×2, `wide` 6×1, `c`/`d`/`e` 4×2).
  - `PostCard` composes `Card` (`variant="interactive"`, `rounded-md`, OLED `bg-surface`), `Badge` (category + tag), uppercase `H3` title, excerpt, `ImagePlaceholder`, and `Read →` arrow.
  - Post 4 (`Recovery`, `wide` layout) displays 2 `Stat` chips (`[Stat Value] cm main` / `drogue`).
- **Behavior & motion:**
  - `Reveal` (`24px`, `500ms`, `80ms` stagger) per card.
  - Hover: `-translate-y-1` lift, `border-accent`, `Read →` arrow nudges right, card image scales `1.05`.
- **Mobile & tablet:**
  - Tablet (`md`): `6`-col grid (`feat` 6 cols, `a`/`b` 3+3 cols, `wide` + `c`/`d`/`e` 6 cols). Mobile (`< md`): `1`-col stack.
