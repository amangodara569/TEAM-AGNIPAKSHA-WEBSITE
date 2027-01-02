# Cleanup & Device Optimization Ledger

- **Branch**: `chore/cleanup-and-devices` (from baseline commit `5abdd07`)
- **Env check mode**: `CI=true` without `.env.local` (restored after runs)

## Phase 0: Baseline Snapshot

- **`src/` files / LOC**: `98` files (`*.ts`, `*.tsx`, `*.css`, `*.mjs`), `9,845` lines (`8,921` TS/TSX LOC)
- **Dependencies**: `12` dependencies, `20` devDependencies
- **Build first-load JS (client chunks per route, uncompressed disk sum)**:
  - `/`: `849 KB` (`21` chunks)
  - `/blog`: `687 KB` (`19` chunks)
  - `/contact`: `816 KB` (`21` chunks)
  - `/members`: `954 KB` (`23` chunks)
  - `/privacy`: `686 KB` (`19` chunks)
  - `/projects`: `698 KB` (`19` chunks)
  - `/projects/engines`: `698 KB` (`19` chunks)
  - `/projects/motors`: `698 KB` (`19` chunks)
  - `/sponsors`: `686 KB` (`19` chunks)
- **Baseline Test Suites (`CI=true`, no `.env.local`)**:
  - `npm run lint`: Pass (`0` errors)
  - `npx tsc --noEmit`: Pass (`0` errors)
  - `npm run build`: Pass (`18/18` static/app routes compiled)
  - `test:unit`: `45` passed (`6` files)
  - `test:components`: `38` passed (`8` files)
  - `test:e2e`: `56` passed
  - `test:a11y`: `20` passed
  - `test:seo`: `24` passed
  - `test:security`: `24` passed
  - `test:mobile`: `19` passed (`21` iPhone skipped in `CI=true`)
- **Baseline Lighthouse Mobile Scores (`npx next start -p 3100`)**:
  - `/`: Perf `91`, A11y `100`, BP `100`, SEO `100`, LCP `3567 ms`, CLS `0`, TBT `32 ms`
  - `/projects`: Perf `72`, A11y `100`, BP `100`, SEO `100`, LCP `908 ms`, CLS `0`, TBT `2076 ms`
  - `/members`: Perf `99`, A11y `100`, BP `100`, SEO `100`, LCP `757 ms`, CLS `0`, TBT `99 ms`
  - `/blog`: Perf `95`, A11y `100`, BP `100`, SEO `100`, LCP `2958 ms`, CLS `0`, TBT `48 ms`
- **Before Screenshots**: `docs/screenshots-before/<route>-{390,820,1280}.png` (`27` files)

## Phase & Group Status

| Phase / Group | Status | Notes / Commit |
|---|---|---|
| Phase 0: Baseline | Done | Recorded metrics + 27 BEFORE screenshots |
| Phase 1: Read-only Audit | Done | See `docs/CLEANUP-AUDIT.md` |
| Phase 2 - G1 (unused exports/types/hooks) | In Progress | — |
| Phase 2 - G2 (unused deps/npm metadata) | Pending | — |
| Phase 2 - G3 (bad asset filenames) | Pending | — |
| Phase 2 - G4 (unused CSS/tokens) | Pending | — |
| Phase 2 - G5 (stale commented lines/docs) | Pending | — |
| Phase 2 - G6 (lint/type slop) | Pending | — |
| Phase 2 - G7 (design-system tokens) | Pending | — |
| Phase 2 - G8 (merge duplicate form primitives) | Pending | — |
| Phase 2 Visual Diff Check | Pending | Compare `docs/screenshots-after-cleanup/` vs `docs/screenshots-before/` |
| Phase 3: Phone & Tablet Optimization | Pending | — |
| Phase 4: Device Matrix & Guard Tests | Pending | — |
| Phase 5: Final Verification & Report | Pending | `docs/CLEANUP-REPORT.md` |
