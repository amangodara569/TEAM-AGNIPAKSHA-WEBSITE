# navbar-footer.md — Global Navbar & Footer Structure

> Reference: `https://stesrocketry.in/` (`src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`).

- **Navbar (fixed top, 88px):**
  - Left: `[Team Logo]` link to `/`.
  - Desktop nav (`>= md`): `Michroma` (`font-display`), uppercase, `2px` underline on hover/active; links: `Home` (`/`), `Projects` (dropdown: `Rockets` -> `/projects`, `Motors` -> `/projects/motors`, `Engines` -> `/projects/engines`, `Payload` -> `/projects/payload`), `Sponsors` (`/sponsors`), `Members` (`/members`), `Contact Us` (`/contact`).
  - Dissolving blur backdrop (`.site-header-backdrop`) transitions opacity after `24px` scroll (`300ms ease`).
  - Mobile (`< md`): native `<button>` hamburger (`44px` tap target) opens right slide-over drawer (`350ms`) with body scroll lock and `Escape` / overlay close.
- **Footer (mounted globally in `RootLayout`):**
  - `bg-bg` (`#000000`), `1px` top `border-border`, 4-col desktop grid (`4 / 2 / 4 / 2` spans across 12 cols): Brand (`[Team Logo]` + `[Footer Description]`), `Explore` (`NavLink`s), `Contact` (`mailto:` `IconLink` + `Contact form` -> `/contact`), `Follow` (external `IconLink`s with `rel="noopener noreferrer"`).
  - Full-width `AGNIPAKSHA` gradient wordmark (`.ft-wordmark`) above bottom bar (`© [Year] [Team Name]` + `Back to top ↑` smooth scroll).
- **Mobile & tablet:**
  - Footer collapses to `2` cols (`md`) and `1` col (`< md`).
