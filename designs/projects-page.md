# projects-page.md — Projects (`/projects`) Structure

> Reference: `https://stesrocketry.in/projects/projects.html` (`css/pj.css`, `js/pj.js`).

- **Routing & structure:**
  - Separate category routes linked by a top category switcher (`.pj-switch` with item counts): `/projects` (Rockets), `/projects/motors` (Motors), `/projects/engines` (Engines), and `/projects/payload` (Payload).
  - Home Mission Log links (`/projects#rocket-1`, etc.) resolve directly on `/projects` with smooth anchor scroll and navbar offset (`scroll-mt-28`).
- **Animated sticky sidebar (`.pj-index`):**
  - Desktop (`>= lg`): `220px` sticky left column (`top-28`, `self-start`) listing `Year` + `Name` for every entry in the active category.
  - Scrollspy (`IntersectionObserver`, `rootMargin: "-42% 0px -52% 0px"`): active item highlights in `text-text`, shifts right, and shows an animated `2px` `--accent` bar (`layoutId` / `350ms`–`400ms`, `prefers-reduced-motion` respected).
  - Mobile & tablet (`< lg`): collapses into a sticky horizontal scrollable strip (`flex overflow-x-auto no-scrollbar`).
- **Project entry anatomy (`.pj-plate`):**
  - `16 / 9` photo (`ImagePlaceholder` or `next/image` with subtle hover zoom `scale-105`), header (`Name`, `Year`, `status` `Badge`, `tagline`, `description`), `specs` grid (`label`, `value`, `unit`), and `highlights` list.
- **Motion:**
  - `Reveal` (`24px`, `500ms`, `80ms` stagger) on entries; sidebar bar slide via Framer Motion `layoutId`.
