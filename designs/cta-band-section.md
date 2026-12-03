# cta-band-section.md — Final CTA Band Structure

> Reference: `https://stesrocketry.in/` (`designs/home-page-layout.md` Section 11).

- **Section structure:**
  - Full-width `Section` (`border-t border-border`, `bg-bg`) placed immediately above the global `Footer`.
  - `Container` holding a horizontal flex row (`justify-between items-end gap-8`) on desktop.
- **Anatomy & components:**
  - Left: large display statement (`Don't just watch history. *Become a part of it.*`) with `*Become a part of it.*` in italic `--accent`.
  - Right: primary `Button` (`variant="primary"`, `size="lg"`, `arrow`) reading `Get in touch` and linking to `/contact`.
- **Behavior & motion:**
  - `Reveal` (`24px`, `500ms`) on scroll into view; button arrow nudges `4px` right on hover (`200ms`).
- **Mobile & tablet:**
  - Stacks vertically (`flex-col items-start gap-6`) on `< md`, aligning cleanly with `Container` side padding.
