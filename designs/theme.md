# theme.md — Universal Theme (single source for all pages)

> Agent: NEVER hardcode colors, fonts, sizes, radii, or durations in components. Use these tokens only.
> REA TASK (once, at start): open the live site, inspect `body` and key elements in DevTools → Computed styles. Replace every value marked (VERIFY) below with the real value. Edit ONLY this file after that.

## Color tokens (verified from stesrocketry.in)
| Token | Value | Use |
|---|---|---|
| `--bg` | #000000 | page background (pure OLED black) |
| `--bg-alt` | #000000 | alternate sections (separated by 1px border dividers) |
| `--surface` | #000000 | cards (merge seamlessly into pure OLED background) |
| `--border` | rgba(255,255,255,0.12) | lines, card borders |
| `--text` | #f2f2f2 | main text |
| `--text-muted` | rgba(242,242,242,0.62) | secondary text |
| `--accent` | #ff7a1a | italic headline words, highlights, hover |
| `--accent-soft` | rgba(255,122,26,0.15) | badges, glows |
| `--placeholder` | #2a2b2e | image placeholder fill |

## Typography (verified from stesrocketry.in)
| Token | Value | Use |
|---|---|---|
| `--font-display` | "Michroma", "Barlow", system-ui, sans-serif | H1/H2 (italic accent word) |
| `--font-body` | "Barlow", system-ui, -apple-system, "Segoe UI", sans-serif | body, UI |
| `--font-mono` | ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace | labels like "FIG. 01", "01 / 06", numbers |

Type scale: h1 `clamp(2.75rem, 8vw, 7rem)` · h2 `clamp(2rem, 5vw, 4rem)` · h3 `1.5rem` · body `1rem/1.6` · eyebrow `0.75rem` uppercase, letter-spacing `0.2em`, color `--accent` or `--text-muted`.

Headline pattern: `Normal words <em>accent word</em>` → `em` is italic + `--accent`.

## Spacing, layout, shape
- Container: max-width 1280px, side padding 1.25rem (mobile) / 2rem (desktop).
- Section vertical padding: 5rem (mobile) / 8rem (desktop).
- Radius: `--radius-sm` 8px · `--radius-md` 20px · `--radius-lg` 28px.
- Breakpoints: sm 640 · md 768 · lg 1024 · xl 1280.

## Motion tokens (verified from stesrocketry.in)
| Token | Value |
|---|---|
| `--ease` | cubic-bezier(0.2, 0.8, 0.2, 1) |
| `--dur-fast` | 200ms |
| `--dur-base` | 500ms |
| `--dur-slow` | 1100ms |
| `--scramble-duration` | 1000ms (clamped 700–1400ms by length) |
| `--scramble-tick` | 40ms |
| `--hero-interval` | 7000ms |
| `--marquee-speed` | 70s per loop |
| Reveal | fade + translateY 24px → 0, once, viewport amount 0.2 |

## UNIVERSAL COMPONENT SYSTEM (NO HARDCODING, EVER)
- **Golden rule:** every visual element on every page is built from ONE shared component in `src/components/ui/`. A design change is made in one place (tokens or the shared component) and updates the whole site.
- **Forbidden in page/section files:** hex colors, `px` sizes, one-off Tailwind color classes (e.g. `bg-orange-500`), inline `style={{}}` for design, custom per-section button/link/card/badge markup, magic numbers for duration/easing.
- **Allowed:** shared components + token-based classes only (`bg-surface`, `text-muted`, `rounded-md`, `duration-base`).

| Component | File | Variants / Props | Used for |
|---|---|---|---|
| `Button` | `src/components/ui/Button.tsx` | `variant` (`primary`/`secondary`/`ghost`/`link`/`icon`), `size` (`sm`/`md`/`lg`), `href` or `onClick`, `arrow` | All buttons and CTA links |
| `NavLink` | `src/components/ui/NavLink.tsx` | `active`, `href` | Navbar, mobile menu, dropdown, footer |
| `IconLink` | `src/components/ui/IconLink.tsx` | `icon`, `label`, `href` | Social and icon+text links |
| `Container` | `src/components/ui/Container.tsx` | `size` | Centered max-width page wrapper |
| `Section` | `src/components/ui/Section.tsx` | `id`, `tone`, `fullBleed` | Page section spacing and background |
| `SectionHeading` | `src/components/ui/SectionHeading.tsx` | `eyebrow`, `title` (`*accent*`), `subtitle`, `align` | Section titles |
| `BlockHeading` | `src/components/ui/BlockHeading.tsx` | `children`, `as` | Large uppercase block titles (e.g. Mission, Vision) |
| `Card` | `src/components/ui/Card.tsx` | `variant` (`default`/`interactive`) | Content cards |
| `PostCard` | `src/components/ui/PostCard.tsx` | `post`, `layout` (`featured`/`wide`/`default`), `href` | Journal and blog post cards |
| `MemberCard` | `src/components/ui/MemberCard.tsx` | `member`, `variant` (`featured`/`head`/`default`) | Team member portrait and bio cards |
| `PageHeader` | `src/components/ui/PageHeader.tsx` | `eyebrow`, `title`, `subtitle`, `backHref`, `backLabel` | Inner page headers |
| `PostBody` | `src/components/ui/PostBody.tsx` | `blocks` (`PostBlock[]`) | Structured blog article body |
| `Input` | `src/components/ui/Input.tsx` | `id`, `label`, `type`, `placeholder`, `required`, `error` | Underline text/email form fields |
| `Textarea` | `src/components/ui/Textarea.tsx` | `id`, `label`, `placeholder`, `required`, `error` | Underline multi-line message fields |
| `Badge` | `src/components/ui/Badge.tsx` | `tone` | Status and category tags |
| `Stat` | `src/components/ui/Stat.tsx` | `value`, `unit`, `label`, `countUp` | Key numbers and metrics |
| `NumberedItem` | `src/components/ui/NumberedItem.tsx` | `number`, `title`, `body` | Numbered list/grid blocks |
| `Tabs` | `src/components/ui/Tabs.tsx` | `items`, `activeId`, `onChange` | Tabbed panels |
| `Accordion` | `src/components/ui/Accordion.tsx` | `items` | FAQ / expandable items |
| `ImagePlaceholder` | `src/components/ui/ImagePlaceholder.tsx` | `label`, `aspectRatio`, `src`, `alt`, `priority` | Images and placeholders |
| `OptimizedVideo` | `src/components/ui/OptimizedVideo.tsx` | `webmSrc`, `mp4Src`, `posterSrc`, `aspectRatio`, `label`, `caption` | In-view lazy video player |
| `Reveal` | `src/components/ui/Reveal.tsx` | `delay`, `stagger` | Scroll/entrance reveal |
| `ScrambleText` | `src/components/ui/ScrambleText.tsx` | `text`, `title`, `tone`, `segments`, `immediate` | Left-to-right headline scramble decode on scroll/load |
| `Marquee` | `src/components/ui/Marquee.tsx` | `items`, `speed` | Continuous horizontal strip |
| `Slideshow` | `src/components/ui/Slideshow.tsx` | `items`, `interval`, `showArrows`, `showCounter`, `showDots` | Hero/media slideshows |

- **Style rules defined ONCE inside each shared component:** one button shape (`primary` rectangle / `secondary` pill), arrow nudge `4px` on hover, `--accent` hover, `2px` `--accent` focus ring; `NavLink` is muted -> text on hover -> `--accent` when active (same component in navbar, mobile menu, dropdown, and footer); `Card` uses `--surface` bg + `1px` `--border` + radius token; `prefers-reduced-motion` handled inside `Reveal`/`Marquee`/`Slideshow` only.
- **How to add something new:** reuse a component or add a `VARIANT`; only if nothing fits, create a new shared `ui/` component and add it to the table above.

## Tailwind mapping
Extend `tailwind.config.ts` so classes like `bg-bg`, `text-muted`, `text-accent`, `font-display`, `rounded-md` read from the CSS variables above. Define variables in `src/styles/globals.css` under `:root`.
