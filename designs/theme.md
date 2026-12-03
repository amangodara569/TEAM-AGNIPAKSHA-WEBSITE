# theme.md — Universal Theme (single source for all pages)

> Agent: NEVER hardcode colors, fonts, sizes, radii, or durations in components. Use these tokens only.
> REA TASK (once, at start): open the live site, inspect `body` and key elements in DevTools → Computed styles. Replace every value marked (VERIFY) below with the real value. Edit ONLY this file after that.

## Color tokens (verified from stesrocketry.in)
| Token | Value | Use |
|---|---|---|
| `--bg` | #050506 | page background |
| `--bg-alt` | #0b0c0e | alternate sections |
| `--surface` | #17181a | cards |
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
- Radius: `--radius-sm` 6px · `--radius-md` 12px · `--radius-lg` 20px.
- Breakpoints: sm 640 · md 768 · lg 1024 · xl 1280.

## Motion tokens (verified from stesrocketry.in)
| Token | Value |
|---|---|
| `--ease` | cubic-bezier(0.2, 0.8, 0.2, 1) |
| `--dur-fast` | 200ms |
| `--dur-base` | 500ms |
| `--dur-slow` | 1100ms |
| `--hero-interval` | 5000ms |
| `--marquee-speed` | 40s per loop |
| Reveal | fade + translateY 24px → 0, once, viewport amount 0.2 |

## Universal component rules
- Buttons: pill (`999px`) for secondary/nav and rectangle (`0px`) for primary CTA, text + arrow `→`, hover moves arrow 6px right and flips fill/text.
- Cards: `--surface` bg, 1px `--border`, `--radius-md`, hover lifts border to `--accent`.
- Image placeholder: `--placeholder` bg, centered mono label (e.g. "HERO IMAGE 1"), keeps the real image's aspect ratio.
- Links in nav: muted → text on hover, active page = `--accent`.
- Focus state: 2px `--accent` outline (accessibility).
- Respect `prefers-reduced-motion`: disable slideshow zoom, marquee, reveals.

## Tailwind mapping
Extend `tailwind.config.ts` so classes like `bg-bg`, `text-muted`, `text-accent`, `font-display`, `rounded-md` read from the CSS variables above. Define variables in `src/styles/globals.css` under `:root`.
