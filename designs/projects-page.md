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
- **Interactive 3D model (`RocketExplorer`):**
  - Shown instead of the `16 / 9` photo when a `ProjectItem` has a `model`. Lakshya A3 (`src/content/lakshya-a3.ts`) and its motor L509 (`src/content/l509.ts`, which reuses the rocket's part details) use it.
  - The `.glb` in `public/models/` is generated from the SolidWorks assembly (1 unit = 1 m, nose along +Y). Node names (`grain-1`, `fin-3`) map to part ids. It must stay free of Draco/meshopt compression, because the site CSP blocks WebAssembly.
  - Paint colours are materials inside the `.glb`; the flag, `LAKSHYA-A3`, LASC patch, team badge, and `TEAM AGNIPAKSHA` stickers come from `public/models/lakshya-a3-decals.png`, which the `.glb` loads by file name. Keep the two files together, and keep each sticker in the same place if you replace the image.
  - `src/lib/rocket-viewer/explode.ts` holds one choreography per `model.layout` (`rocket`, `motor`) and `viewer.ts` the three.js scene. three.js and the model download only when the viewer nears the screen, and frames render only while something moves.
  - Controls: `Explode` / `Assemble`, a scrub slider, zoom, reset, full screen, drag or arrow keys to rotate, and a numbered parts list matching the callouts. Wide screens lay the rocket flat; tall screens stand it up.
  - Fallbacks: a poster image while loading and when WebGL is off; a retry button when the model fails to load; no tweening under `prefers-reduced-motion`.
- **Motion:**
  - `Reveal` (`24px`, `500ms`, `80ms` stagger) on entries; sidebar bar slide via Framer Motion `layoutId`.
