# Cleanup Audit (`Phase 1` Read-Only)

## Summary Counts by Category
- Cat 1 (Unused files/exports/types): **23** items (`2` files, `9` value exports, `12` type exports)
- Cat 2 (Deps/scripts/env): **5** items (`4` depcheck false positives, `1` stale `main` field in `package.json`, `0` unused env vars)
- Cat 3 (Assets/filenames): **11** items (`2` unreferenced `public/` files kept, `1` untracked `designs/background.jpg`, `5` bad asset filenames, `4` files > `500 KB`)
- Cat 4 (CSS/tokens/keyframes/`!important`): **5** items (`0` unused classes, `2` unused `:root` tokens, `3` reduced-motion `!important`)
- Cat 5 (Commented code/logs/TODOs): **6** items (`0` `console.*`/`debugger`/`TODO`, `2` commented CSS lines, `4` intentional hidden feature blocks)
- Cat 6 (Duplicates & files > 300 LOC): **6** items (`2` duplicate form blocks -> merge with `FormField`/`FormMessage`, `4` files > `300` LOC)
- Cat 7 (Type & lint slop): **1** item (`1` `eslint-disable-next-line` in `Slideshow.tsx`, `0` `any`/`@ts-ignore`/empty `catch`)
- Cat 8 (Design-system leaks): **11** items (`8` `text-[var(--rank-cyan)]`/`text-[var(--rank-gold)]` utility shortcuts, `3` valid Edge/Manifest hex files)
- Cat 9 (Content slop / placeholders): **211** `[...]` placeholders (`check:placeholders`, kept intact)
- Cat 10 (Stale docs): **8** docs mentioning removed cookie/old baseline details
- Cat 11 (A11y & SEO leftovers): **0** defects (`0` missing `alt`, `0` duplicate IDs, `0` empty `href="#"`, `1` `h1` per route)

---

## Category 1: Unused Files, Exports, Types & Hooks (`npx knip`)

| Item | Evidence | Risk | Action |
|---|---|---|---|
| `src/components/ui/FormField.tsx`, `FormMessage.tsx` | Flagged unused by `knip`; `Input` & `Textarea` inline identical markup | Low | Merge (reuse in `Input`/`Textarea` in G8) |
| `propulsionLead`..`softwareLead` (`src/content/members.ts`) | Flagged unused externally (`knip`), used in `memberGroups` inside file | Low | Keep (requested per-lead exports) |
| `ScrollTrigger` (`src/lib/gsap.ts:11`) | Registered internally on import; exported symbol unused externally | Low | Remove from export (G1) |
| `resetRedisClient` (`src/lib/redis.ts:22`) | Test helper unreferenced across `src/` & `tests/` | Low | Ask me / Keep (`needs decision`) |
| `mockRouter`, `mockResendSend` (`tests/helpers/mocks.ts`) | Used inside `mocks.ts` only; exported unused (`knip`) | Low | Remove `export` keyword (G1) |
| 12 internal exported interfaces/types (`AccordionItem`, `SlideItem`, `NavSubItem`, `EngineSpec`, `SubsystemBullet`, `PostStat`, `ProjectSpec`, `SponsorItem`, `ScramblePhase`, `PartOffset`, `CalloutPosition`, `ContactInput`) | `knip` unused exported types; referenced only in defining file | Low | Remove `export` keyword (G1) |

## Category 2: Dependencies, Scripts & Env

| Item | Evidence | Risk | Action |
|---|---|---|---|
| `@lhci/cli`, `@tailwindcss/postcss`, `postcss`, `tailwindcss` | Flagged by `depcheck` (false positive: CLI / PostCSS / CSS `@import`) | High if removed | Keep |
| `"main": "index.js"` in `package.json` | Flagged missing by `knip` (`Next.js` app has no `index.js`) | Low | Remove field (G2) |
| `src/lib/env.ts` vs `.env.example` | All 9 `env.ts` keys present in `.env.example`; `check:env` valid | Low | Keep |

## Category 3: Assets, Bad Filenames & > 500 KB Files

| Item | Evidence | Risk | Action |
|---|---|---|---|
| `public/.well-known/security.txt` | RFC 9116 route; static HTTP endpoint | High if removed | Keep |
| `public/models/lakshya-a3-decals.png` (`307 KB`) | Referenced inside binary `public/models/lakshya-a3.glb` | High if removed | Keep |
| `designs/background.jpg` (`1.6 MB`, untracked) | User design reference; unused in `src/` | Low | Ask me (`needs decision`) |
| `public/images/home/team logo.jpeg` (`44 KB`) | Space in filename (`home.ts`, `layout.tsx`) | Low | Rename -> `team-logo.jpeg` (G3) |
| 4 × `public/images/home/WhatsApp Image 2026-12-30 ...jpeg` (`178 KB`–`1.1 MB`) | Spaces, parentheses & generic camera filenames | Low | Rename -> `hero-1.jpeg`..`hero-4.jpeg` (G3) |
| 3 hero JPEGs > `500 KB` + `public/videos/engine-test.mp4` (`8.9 MB`) | Over `500 KB` on disk (Next serves `~25 KB` WebPs) | Med | Ask me (`needs decision`: CDN/compress) |

## Category 4: CSS, Tokens, Keyframes & `!important`

| Item | Evidence | Risk | Action |
|---|---|---|---|
| All CSS classes in `src/styles/globals.css` | Every class matched in `src/` | Low | Keep |
| `--dur-slow` (`1100ms`), `--hero-interval` (`7000ms`) | Defined in `:root` with zero CSS/TS readers (`Slideshow` uses `DEFAULT_INTERVAL_MS` `7000`) | Low | Remove `--dur-slow`, wire or remove `--hero-interval` (G4) |
| 3 × `!important` in `globals.css:158-160` | `@media (prefers-reduced-motion: reduce)` safety override | High if removed | Keep |

## Category 5: Commented Code, Logs, TODOs & Stale Comments

| Item | Evidence | Risk | Action |
|---|---|---|---|
| `console.*`, `debugger`, `TODO`, `FIXME` | `0` occurrences in `src/` | — | None needed |
| `/* outline: 2px solid var(--accent); */` (`globals.css:125`), `/* border-color: var(--accent); */` (`globals.css:343`) | Commented-out legacy orange CSS rules | Low | Remove commented CSS (G5) |
| `heroLabel` (`home.ts`, `Hero.tsx`), `Payload` (`projects.ts`, `home.ts`), `Journal` footer (`home.ts`), `rocket-1` (`projects.ts`), `acme` example (`sponsors.ts`) | Intentionally hidden content/features per user prompts | Med | Keep (G5 leaves intact) |

## Category 6: Duplicates & Files > 300 Lines

| Item | Evidence | Risk | Action |
|---|---|---|---|
| `Input.tsx` + `Textarea.tsx` vs `FormField.tsx` + `FormMessage.tsx` | Identical label + error `<p role="alert">` wrapper duplicated | Low | Merge via `<FormField>` (G8) |
| `viewer.ts` (`633`), `home.ts` (`557`), `RocketExplorer.tsx` (`505`), `Navbar.tsx` (`313`) | Over 300 lines | Low | Keep (note in report; lazy-load `RocketExplorer` in Phase 3) |

## Category 7: Type & Lint Slop

| Item | Evidence | Risk | Action |
|---|---|---|---|
| `any`, `@ts-ignore`, `@ts-expect-error`, empty `catch` | `0` occurrences in `src/` | — | None needed |
| `// eslint-disable-next-line react-hooks/exhaustive-deps` (`Slideshow.tsx:114`) | Suppresses missing `goTo` dependency | Low | Fix cleanly with `useCallback` + remove disable (G6) |

## Category 8: Design-System Leaks

| Item | Evidence | Risk | Action |
|---|---|---|---|
| `text-[var(--rank-cyan)]`, `text-[var(--rank-gold)]` (8× in `MissionLog`, `ProjectBlueprint`, `RocketExplorer`) | Arbitrary bracket syntax instead of Tailwind `@theme` tokens | Low | Map `--color-rank-gold` & `--color-rank-cyan` in `@theme inline` + use `text-rank-gold` / `text-rank-cyan` (G7) |
| Hex colors in `icon.tsx`, `manifest.ts`, `opengraph-image.tsx` | Platform metadata/ImageResponse requires hex strings | Low | Keep |

## Category 9: Content Slop

| Item | Evidence | Risk | Action |
|---|---|---|---|
| `211` `[...]` placeholders (`npm run check:placeholders`) | `home.ts` (`86`), `posts.ts` (`65`), `projects.ts` (`33`), `members.ts` (`16`), `contact.ts` (`5`), `sponsors.ts` (`4`), `l509.ts` (`1`), `lakshya-a3.ts` (`1`) | High if altered | Keep (real/user placeholders) |

## Category 10: Stale Docs

| Item | Evidence | Risk | Action |
|---|---|---|---|
| `docs/COOKIES.md` + cookie/old count mentions in `PROJECT-STATUS.md`, `MOBILE-AUDIT.md`, `TEST-REPORT.md`, etc. | Cookies removed cleanly; counts pre-date Scramble/cleanup | Low | Keep historical reports, add note in `CLEANUP-REPORT.md` & `COOKIES.md` (if `COOKIES-DISABLED` / archival note) |

## Category 11: Accessibility & SEO Leftovers

| Item | Evidence | Risk | Action |
|---|---|---|---|
| Alt text, DOM IDs, empty links (`href="#"`), heading counts | `0` missing `alt`, `0` duplicate IDs, `0` empty `href="#"`, 1 `<h1>` per route (`a11y` & `seo` suites pass) | — | None needed |
