# members-page.md — Members (`/members`) Structure

> Reference: `https://stesrocketry.in/members/members.html` (layout and card structure; placeholder names/bios).

- **Page structure (top to bottom):**
  1. `PageHeader`: back link (`Back to home`), eyebrow (`[Team Name] / Team`), H1 (`*Members*`), intro subtitle (`[Members Intro]`).
  2. `#lead`: **Team lead** — single featured slot (`variant="featured"`).
  3. **5 ordered sections** (each with 1 distinct `Head` card `variant="head"` + 5 normal member cards `variant="default"`):
     - `#propulsion`: **Propulsion**
     - `#simulations`: **Simulations**
     - `#avionics`: **Avionics**
     - `#structures-aerodynamics`: **Structures and Aerodynamics**
     - `#software-groundstation`: **Software & Groundstation**
  4. Global `Footer` from `src/app/layout.tsx`.
- **Card anatomy:**
  - `4 / 5` portrait container (`ImagePlaceholder` when no `photoSrc`, `next/image` when provided) with subtle hover zoom (`scale-105`).
  - Uppercase `font-display` name (`H3`), role `Badge` (`accent` for `featured`/`head`, `muted` for `default`), short bio (`text-muted`), and external LinkedIn link (`target="_blank" rel="noopener noreferrer"` when `linkedinUrl` is set).
  - `featured` (`Team lead`) & `head` (`Head`): 2-column horizontal split on desktop (`md:grid-cols-12`, portrait left, details right); stacked on mobile. `head` uses `border-accent/50 bg-accent-soft` to stand out from the 5 normal cards.
- **Grid & motion:**
  - 5-member grid: horizontal left-to-right swipe row on mobile (`< md`: `flex overflow-x-auto snap-x snap-mandatory`), `2` cols (`768px`), `3` cols (`1024px`), `5` cols (`1280px`), `border-t border-border`, `bg-bg`.
  - Conditional `> 5` desktop horizontal scroll: when a section has `> 5` non-lead cards on `>= md`, cards render in a pinned GSAP `ScrollTrigger` horizontal track (`pin: true`, `scrub: 1`, `invalidateOnRefresh: true`); `prefers-reduced-motion: reduce` skips pinning and uses native horizontal scroll.
  - Non-lead cards (`variant="default"`): front face shows portrait, `Name`, and `Batch 2026`; desktop hover bulges (`scale: 1.04`) with white border shadow/glow (disabled when flipped or on touch); click / `Enter` / `Space` triggers fast `0.35s` 180deg Y-axis 3D flip to reveal `Name`, `Batch 2026`, `Role`, and clickable LinkedIn, Instagram, and Email (`mailto:`) links.
