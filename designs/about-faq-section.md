# about-faq-section.md — About + FAQ (`#about`) Structure

> Reference: `https://stesrocketry.in/` (`designs/home-page-layout.md` Section 10).

- **Section structure (top to bottom):**
  - `SectionHeading`: eyebrow `About`, `H2` `About [Team Name] *Rocketry*`.
  - 7 Q&A items rendered inside a shared `ui/Accordion.tsx` (one open at a time, or static list if verified static).
- **Anatomy & components:**
  - 7 product-specific questions (`What is the team?`, `How does the team compete?`, `Which rockets have been built?`, `What engines and motors are built?`, `What avionics and payloads are developed?`, `Which competitions does the team enter?`, `How can someone join, sponsor, or contact?`) with `[Answer text]` placeholders.
  - Each `Accordion` row uses a native `<button type="button" aria-expanded>` with `min-h-11` tap target and `+`/`−` indicator.
- **Behavior & motion:**
  - `Reveal` (`24px`, `500ms`, `80ms` stagger) on section heading and FAQ list; smooth height/opacity transition (`200ms`–`300ms`) respecting `prefers-reduced-motion`.
  - Keyboard accessible via `Tab`, `Enter`, and `Space`.
- **Mobile & tablet:**
  - Full-width single-column `max-w-4xl` layout across `375px`, `768px`, and `1280px`.
