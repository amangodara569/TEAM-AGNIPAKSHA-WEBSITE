# Cookies, Preferences & Anonymous Section Tracking

## Cookie & Storage Inventory

| Cookie Name | Category | Purpose | Contents | Lifetime | Flags | Set By | Needs Consent |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `site_consent` | Necessary | Remembers the visitor's cookie consent choices and version | `{ v: 1, prefs: bool, analytics: bool, ts: number }` | 180 days | `Path=/; SameSite=Lax; Secure` (prod) | `POST /api/consent` | No |
| `site_prefs` | Preferences | Stores UI preferences, last visited section, and top 6 sections | `{ motion, slideshowAutoplay, lastSection, topSections }` (max ~500 B) | 365 days | `Path=/; SameSite=Lax; Secure` (prod) | `POST /api/prefs` | Yes (`prefs: true`) |
| Auth session (future) | Necessary | Admin `/admin` session token (Phase 2 Auth.js) | Signed session token | Session / 30 days | `HttpOnly; Path=/; SameSite=Lax; Secure` | Auth.js | No |
| Analytics events | Analytics | Counts aggregate section views and dwell time with zero cookies or IDs | None (cookie-less `POST /api/track` batch) | — | — | Browser `sendBeacon` | Yes (`analytics: true`) |

## Data Model

1. **Consent (`site_consent`)**:
   - `v`: integer consent version (`1`). Changing `v` re-prompts visitors on next load.
   - `prefs`: boolean enabling `site_prefs` persistence.
   - `analytics`: boolean enabling anonymous `POST /api/track` events.
   - `ts`: Unix epoch milliseconds when the choice was saved.
   - Global Privacy Control (`Sec-GPC: 1`) or `DNT: 1` defaults both `prefs` and `analytics` to `false` until explicitly accepted.
2. **Preferences (`site_prefs`)**:
   - `motion`: `"auto" | "reduced"`
   - `slideshowAutoplay`: `boolean`
   - `lastSection`: optional known section ID (e.g. `"journal"`, `"subsystems"`)
   - `topSections`: record of `{ [sectionId]: count }` capped to the 6 highest-count sections.
3. **Aggregate Section Stats (`SectionStat` in Prisma / `DevStore`)**:
   - `{ id, day (UTC date), route, section, views, totalDwellMs }` with unique key `(day, route, section)`.
   - Never stores IP addresses, user agents, referrers, query strings, or visitor IDs.
   - Retention helper deletes rows older than 400 days.

## Event Flow

1. **Server render (`layout.tsx`)**: Reads `site_consent`, `site_prefs`, and `Sec-GPC`/`DNT` headers; passes initial state to the client provider so the banner never flashes for returning users.
2. **Consent choice**: User clicks **Accept all**, **Reject all**, or **Customize -> Save** -> `POST /api/consent` validates with Zod and sets `site_consent`. If `prefs` is withdrawn (`false`), `site_prefs` is immediately deleted (`Max-Age=0`).
3. **Preferences update**: `usePreferences()` applies motion/autoplay immediately in the page; if `prefs` consent is granted, `POST /api/prefs` persists `site_prefs`.
4. **Section tracking**: `useSectionTracking(route)` observes `<Section id=...>` at `threshold: 0.5`. After 1 second visible, it records 1 view and tracks dwell time (capped at 60s). On `pagehide`/`visibilitychange`, if `analytics` consent is true and `Sec-GPC`/`DNT` is off, it batches events to `POST /api/track` via `navigator.sendBeacon` (fallback `fetch` with `keepalive`).
