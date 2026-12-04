# Database Guide

## Schema
- `prisma/schema.prisma` defines `SectionStat`:
  - `id` (cuid), `day` (`Date`), `route`, `section`, `views` (`Int`), `totalDwellMs` (`Int`)
  - Unique constraint: `@@unique([day, route, section])`
- Initial SQL migration: `prisma/migrations/0001_section_stats/migration.sql` (written, not applied to any remote DB).

## Local & Production Behavior
- When `DATABASE_URL` is unset, `getStatsStore()` uses `DevStore` (in-memory, resets on restart).
- When `DATABASE_URL` is set, `getStatsStore()` uses `DatabaseStore` (Prisma `upsert` increments).
- `deleteOlderThan(400)` prunes rows older than 400 days.

## Applying Migrations (Manual Step)
1. Set `DATABASE_URL` in `.env.local` (or CI/Vercel).
2. Run `npx prisma generate && npx prisma migrate deploy`.
3. Verify with `npm run report:sections`.
