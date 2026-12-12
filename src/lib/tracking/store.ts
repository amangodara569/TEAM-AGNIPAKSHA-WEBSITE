import type { TrackEvent } from "@/lib/tracking/schemas";
import { getRedisClient } from "../redis.ts";

export interface SectionStatSummary {
  route: string;
  section: string;
  views: number;
  avgDwellMs: number;
}

// Storage interface shared by in-memory DevStore and Prisma DatabaseStore.
export interface StatsStore {
  recordBatch(events: readonly TrackEvent[]): Promise<void>;
  getTopSections(days: number): Promise<SectionStatSummary[]>;
  deleteOlderThan(days?: number): Promise<number>;
}

interface DevStatRow {
  day: string;
  route: string;
  section: string;
  views: number;
  totalDwellMs: number;
}

const devRows = new Map<string, DevStatRow>();
let devNoticeLogged = false;

function toUtcDayString(date: Date): string {
  return date.toISOString().slice(0, 10);
}

// In-memory fallback store used when DATABASE_URL is not configured.
export class DevStore implements StatsStore {
  constructor() {
    if (process.env.NODE_ENV === "development" && !devNoticeLogged) {
      devNoticeLogged = true;
      console.info(
        "[tracking] DATABASE_URL not set; using in-memory DevStore (resets on restart)."
      );
    }
  }

  async recordBatch(events: readonly TrackEvent[]): Promise<void> {
    const day = toUtcDayString(new Date());
    for (const ev of events) {
      const key = `${day}|${ev.route}|${ev.section}`;
      const current = devRows.get(key) ?? {
        day,
        route: ev.route,
        section: ev.section,
        views: 0,
        totalDwellMs: 0,
      };
      current.views += ev.views;
      current.totalDwellMs += ev.dwellMs;
      devRows.set(key, current);
    }
  }

  async getTopSections(days: number): Promise<SectionStatSummary[]> {
    const cutoff = new Date(Date.now() - days * 86_400_000);
    const cutoffDay = toUtcDayString(cutoff);
    const totals = new Map<
      string,
      { route: string; section: string; views: number; dwell: number }
    >();

    for (const row of devRows.values()) {
      if (row.day < cutoffDay) continue;
      const key = `${row.route}|${row.section}`;
      const agg = totals.get(key) ?? {
        route: row.route,
        section: row.section,
        views: 0,
        dwell: 0,
      };
      agg.views += row.views;
      agg.dwell += row.totalDwellMs;
      totals.set(key, agg);
    }

    return Array.from(totals.values())
      .map((item) => ({
        route: item.route,
        section: item.section,
        views: item.views,
        avgDwellMs: item.views > 0 ? Math.round(item.dwell / item.views) : 0,
      }))
      .sort((a, b) => b.views - a.views);
  }

  async deleteOlderThan(days = 400): Promise<number> {
    const cutoffDay = toUtcDayString(new Date(Date.now() - days * 86_400_000));
    let deleted = 0;
    for (const [key, row] of devRows.entries()) {
      if (row.day < cutoffDay) {
        devRows.delete(key);
        deleted += 1;
      }
    }
    return deleted;
  }
}

interface PrismaLikeClient {
  sectionStat: {
    upsert(args: unknown): Promise<unknown>;
    groupBy(args: unknown): Promise<
      Array<{
        route: string;
        section: string;
        _sum: { views: number | null; totalDwellMs: number | null };
      }>
    >;
    deleteMany(args: unknown): Promise<{ count: number }>;
  };
}

// Prisma-backed store used when DATABASE_URL is configured.
export class DatabaseStore implements StatsStore {
  private async getClient(): Promise<PrismaLikeClient> {
    const pkg = "@prisma/client";
    const mod = (await import(/* webpackIgnore: true */ pkg)) as {
      PrismaClient: new () => PrismaLikeClient;
    };
    return new mod.PrismaClient();
  }

  async recordBatch(events: readonly TrackEvent[]): Promise<void> {
    const prisma = await this.getClient();
    const day = new Date(`${toUtcDayString(new Date())}T00:00:00.000Z`);

    for (const ev of events) {
      await prisma.sectionStat.upsert({
        where: {
          day_route_section: { day, route: ev.route, section: ev.section },
        },
        create: {
          day,
          route: ev.route,
          section: ev.section,
          views: ev.views,
          totalDwellMs: ev.dwellMs,
        },
        update: {
          views: { increment: ev.views },
          totalDwellMs: { increment: ev.dwellMs },
        },
      });
    }
  }

  async getTopSections(days: number): Promise<SectionStatSummary[]> {
    const prisma = await this.getClient();
    const cutoff = new Date(Date.now() - days * 86_400_000);
    const grouped = await prisma.sectionStat.groupBy({
      by: ["route", "section"],
      where: { day: { gte: cutoff } },
      _sum: { views: true, totalDwellMs: true },
    });

    return grouped
      .map((row) => {
        const views = row._sum.views ?? 0;
        const dwell = row._sum.totalDwellMs ?? 0;
        return {
          route: row.route,
          section: row.section,
          views,
          avgDwellMs: views > 0 ? Math.round(dwell / views) : 0,
        };
      })
      .sort((a, b) => b.views - a.views);
  }

  async deleteOlderThan(days = 400): Promise<number> {
    const prisma = await this.getClient();
    const cutoff = new Date(Date.now() - days * 86_400_000);
    const result = await prisma.sectionStat.deleteMany({
      where: { day: { lt: cutoff } },
    });
    return result.count;
  }
}

const REDIS_STATS_PREFIX = "stats:day:";
const REDIS_STATS_TTL_SECONDS = 400 * 86_400;

// Upstash Redis-backed store keeping anonymous daily section aggregates across restarts.
export class RedisStore implements StatsStore {
  private readonly fallback = new DevStore();

  // Build the daily Redis hash key (e.g. stats:day:2026-12-12).
  private dayKey(day: string): string {
    return `${REDIS_STATS_PREFIX}${day}`;
  }

  async recordBatch(events: readonly TrackEvent[]): Promise<void> {
    const redis = getRedisClient();
    if (!redis) {
      await this.fallback.recordBatch(events);
      return;
    }

    const dayKey = this.dayKey(toUtcDayString(new Date()));
    try {
      const pipeline = redis.pipeline();
      for (const ev of events) {
        const fieldBase = `${ev.route}|${ev.section}`;
        pipeline.hincrby(dayKey, `${fieldBase}:views`, ev.views);
        pipeline.hincrby(dayKey, `${fieldBase}:dwell`, ev.dwellMs);
      }
      pipeline.expire(dayKey, REDIS_STATS_TTL_SECONDS);
      await pipeline.exec();
    } catch {
      // Keep tracking resilient by falling back to DevStore if Redis is unreachable.
      await this.fallback.recordBatch(events);
    }
  }

  async getTopSections(days: number): Promise<SectionStatSummary[]> {
    const redis = getRedisClient();
    if (!redis) return this.fallback.getTopSections(days);

    const totals = new Map<
      string,
      { route: string; section: string; views: number; dwell: number }
    >();

    try {
      const dayCount = Math.max(1, Math.min(days, 400));
      const pipeline = redis.pipeline();
      for (let i = 0; i < dayCount; i += 1) {
        const day = toUtcDayString(new Date(Date.now() - i * 86_400_000));
        pipeline.hgetall<Record<string, number>>(this.dayKey(day));
      }

      const dayHashes = (await pipeline.exec()) as Array<Record<
        string,
        number | string
      > | null>;

      for (const hash of dayHashes) {
        if (!hash || typeof hash !== "object") continue;
        for (const [field, rawVal] of Object.entries(hash)) {
          const val = Number(rawVal) || 0;
          const sep = field.lastIndexOf(":");
          if (sep <= 0) continue;
          const metric = field.slice(sep + 1);
          const pair = field.slice(0, sep);
          const pipeIdx = pair.indexOf("|");
          if (pipeIdx <= 0) continue;
          const route = pair.slice(0, pipeIdx);
          const section = pair.slice(pipeIdx + 1);
          const agg = totals.get(pair) ?? { route, section, views: 0, dwell: 0 };
          if (metric === "views") agg.views += val;
          if (metric === "dwell") agg.dwell += val;
          totals.set(pair, agg);
        }
      }

      return Array.from(totals.values())
        .map((item) => ({
          route: item.route,
          section: item.section,
          views: item.views,
          avgDwellMs: item.views > 0 ? Math.round(item.dwell / item.views) : 0,
        }))
        .sort((a, b) => b.views - a.views);
    } catch {
      return this.fallback.getTopSections(days);
    }
  }

  async deleteOlderThan(days = 400): Promise<number> {
    const redis = getRedisClient();
    if (!redis) return this.fallback.deleteOlderThan(days);

    const cutoffDay = toUtcDayString(new Date(Date.now() - days * 86_400_000));
    let deleted = 0;

    try {
      let cursor = "0";
      do {
        const [nextCursor, keys] = await redis.scan(cursor, {
          match: `${REDIS_STATS_PREFIX}*`,
          count: 100,
        });
        cursor = String(nextCursor);
        const expiredKeys = keys.filter(
          (k) => k.slice(REDIS_STATS_PREFIX.length) < cutoffDay
        );
        if (expiredKeys.length > 0) {
          deleted += await redis.del(...expiredKeys);
        }
      } while (cursor !== "0");
      return deleted;
    } catch {
      return this.fallback.deleteOlderThan(days);
    }
  }
}

// Select DatabaseStore when DATABASE_URL is set, RedisStore when Upstash is set, otherwise DevStore.
export function getStatsStore(): StatsStore {
  if (process.env.DATABASE_URL) return new DatabaseStore();
  if (getRedisClient()) return new RedisStore();
  return new DevStore();
}

// Reset DevStore between unit tests.
export function resetDevStatsStore(): void {
  devRows.clear();
}
