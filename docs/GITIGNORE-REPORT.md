# `.gitignore` Audit & Verification Report

- **Branch**: `chore/gitignore` (not pushed)
- **Date**: 2026-12-12
- **Total Tracked Files (`git ls-files`)**: `179` (`AGENTS.md`: 1, `designs`: 21, `docs`: 11, `.env.example`: 1, `.github`: 3, `prisma`: 2, `public`: 2, `scripts`: 3, `src`: 103, `tests`: 20, root configs: 12)

## 1. Files Untracked in This Change

- **0 files** required `git rm --cached`: `git ls-files -c -i --exclude-standard` confirmed zero tracked files in the repository matched the ignore rules (all `node_modules/`, `.next/`, `coverage/`, `playwright-report/`, `test-results/`, `.lighthouseci/`, `*.tsbuildinfo`, and `.env.local` were already untracked).
- `.env.example` remains tracked and matches the keys read by `src/lib/env.ts` with empty placeholder values.

## 2. Large Tracked Files (> 1 MB)

| Size | Path | Recommendation |
| --- | --- | --- |
| `8.88 MB` | `public/videos/engine-test.mp4` | Keep untouched for now; move to a Media CDN (Cloudflare R2 or Cloudinary) or Git LFS before scaling media assets so repo clones stay fast. |

## 3. Secret Scan Results (Names Only)

- **Git history (`git rev-list --all`)**: **0** secret pattern matches (`re_`, `sk_`, `ghp_`, `AKIA`, `BEGIN PRIVATE KEY`, `gQAA...`, or real credential assignments).
- **Tracked working tree**: **0** real secrets. `git grep` flagged only dummy test stubs in `tests/unit/contact-api.test.ts` (`RESEND_API_KEY`, `UPSTASH_REDIS_REST_TOKEN` — uncommitted) and `tests/unit/cookies-and-tracking.test.ts` (`UPSTASH_REDIS_REST_TOKEN`, `DATABASE_URL` — uncommitted).
- **Git-ignored `.env.local` (untracked)**: Contains `RESEND_API_KEY` (line 5), `UPSTASH_REDIS_REST_URL` (line 14), and `UPSTASH_REDIS_REST_TOKEN` (line 15). Because `RESEND_API_KEY` and `UPSTASH_REDIS_REST_TOKEN` were pasted in chat earlier, rotate both keys manually.

## 4. `.gitignore` Decisions Per Group (76 lines)

| Group | Rules | Decision / Rationale |
| --- | --- | --- |
| 1. Dependencies | `node_modules/`, `.pnp`, `.pnp.js`, `.yarn/{cache,unplugged,build-state.yml,install-state.gz}` | Ignore installed dependencies and Yarn cache; keep `package-lock.json` tracked. |
| 2. Next.js build | `.next/`, `out/`, `dist/`, `build/`, `*.tsbuildinfo` | Ignore build artifacts and TS incremental build cache. |
| 3. Secrets & env | `.env`, `.env.*`, `!.env.example`, `*.pem`, `*.key`, `*.p12`, `*.pfx`, `service-account*.json`, `secrets/` | Block all secret files while keeping `.env.example` tracked. |
| 4. Tests & reports | `coverage/`, `playwright-report/`, `test-results/`, `blob-report/`, `playwright/.cache/`, `.lighthouseci/`, `lhci-reports/`, `.nyc_output/` | Ignore all test, coverage, and Lighthouse outputs. |
| 5. Deployment tools | `.vercel/`, `.turbo/` | Ignore local Vercel CLI and Turborepo state. |
| 6. Cache & logs | `cache/`, `.eslintcache`, `*.log`, `npm-debug.log*`, `yarn-debug.log*`, `pnpm-debug.log*` | Added `cache/` (empty local folder) plus linter/package logs. |
| 7. OS & editor junk | `.DS_Store`, `Thumbs.db`, `*.swp`, `.idea/`, `.vscode/` | Ignored `.vscode/` entirely (none exists yet) to avoid committing personal paths. |
| 8. AI / agent tools | `/.agent/`, `/.gemini/`, `/.claude/`, `/.cursor/` | Ignore local agent caches/scratch at repo root; keep `AGENTS.md` and `docs/` tracked. |
| 9. Local data | `*.db`, `*.sqlite`, `prisma/dev.db`, `*.local.json`, `tmp/`, `.tmp/` | Ignore local databases and scratch files; keep `prisma/schema.prisma` and `prisma/migrations/`. |
| 10. Husky | `.husky/_/` | Ignore generated Husky internals while keeping hook scripts tracked if added later. |
| 11. Generated types | `next-env.d.ts` | Kept ignored because fresh clone passed `npx tsc --noEmit` before `next build`. |

## 5. Fresh-Clone CI Verification (`/tmp/fresh-clone-test`, deleted after)

Ran with `CI=true` and no `.env.local` on a fresh clone of `chore/gitignore`:
- `npm ci --offline`: **PASS**
- `npm run lint`: **PASS**
- `npx tsc --noEmit` (before build, no `next-env.d.ts`): **PASS**
- `npm run build` (`22/22` routes): **PASS**
- `npm run test:unit`: **PASS** (`36/36`)
- `npm run test:components`: **PASS** (`31/31`)
- `npm run test:e2e`: **PASS** (`48/48`)
- `npm run test:a11y`: **PASS** (`24/24`)
- `npm run test:seo`: **PASS** (`26/26`)
- `npm run test:security`: **PASS** (`28/28`)

## 6. If a Secret Was Ever Committed

1. **Rotate the key first** in the provider dashboard (Resend, Upstash, Turnstile, etc.) so the old token stops working immediately—this is the only step that stops abuse.
2. **History cleanup is optional and risky**: rewriting git history (`git filter-repo` or BFG) changes commit hashes for all collaborators and requires a coordinated force-push, so decide manually if compliance requires it; do not rewrite history automatically.

## 7. Prepared Commit Message (Local Branch Only)

`chore: audit and organize .gitignore rules and add report`
