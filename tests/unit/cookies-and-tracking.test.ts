import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as postConsent } from "@/app/api/consent/route";
import { POST as postTrack } from "@/app/api/track/route";
import {
  CONSENT_VERSION,
  MAX_TOP_SECTIONS,
  type KnownSectionId,
} from "@/lib/cookies/constants";
import {
  consentInputSchema,
  consentSchema,
  incrementTopSections,
  prefsSchema,
} from "@/lib/cookies/schemas";
import {
  buildCookieOptions,
  getServerConsent,
  getServerPrefs,
  hasGpcOrDnt,
} from "@/lib/cookies/server";
import { getRedisClient, resetRedisClient } from "@/lib/redis";
import { trackBatchSchema } from "@/lib/tracking/schemas";
import {
  DevStore,
  getStatsStore,
  RedisStore,
  resetDevStatsStore,
} from "@/lib/tracking/store";

const { mockPipeline, mockScan, mockDel } = vi.hoisted(() => {
  const pipeline = {
    hincrby: vi.fn(),
    expire: vi.fn(),
    hgetall: vi.fn(),
    exec: vi.fn<() => Promise<unknown[]>>(async () => []),
  };
  return {
    mockPipeline: pipeline,
    mockScan: vi.fn(async () => ["0", [] as string[]]),
    mockDel: vi.fn(async () => 0),
  };
});

// Mock Upstash Redis client so unit tests verify RedisStore logic without real network calls.
vi.mock("@upstash/redis", () => ({
  Redis: class MockRedis {
    pipeline = () => mockPipeline;
    scan = mockScan;
    del = mockDel;
  },
}));

const savedRedisEnv = {
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
  db: process.env.DATABASE_URL,
};

beforeEach(() => {
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  delete process.env.DATABASE_URL;
  resetRedisClient();
  vi.clearAllMocks();
});

afterEach(() => {
  resetDevStatsStore();
  resetRedisClient();
  process.env.UPSTASH_REDIS_REST_URL = savedRedisEnv.url;
  process.env.UPSTASH_REDIS_REST_TOKEN = savedRedisEnv.token;
  process.env.DATABASE_URL = savedRedisEnv.db;
});

// Consent and preference Zod schemas, caps, and cookie helpers.
describe("cookie schemas and server helpers", () => {
  it("validates site_consent and rejects unknown keys or wrong version", () => {
    expect(
      consentSchema.safeParse({
        v: CONSENT_VERSION,
        prefs: true,
        analytics: false,
        ts: 1700000000000,
      }).success
    ).toBe(true);

    expect(
      consentSchema.safeParse({
        v: 99,
        prefs: true,
        analytics: false,
        ts: 1,
      }).success
    ).toBe(false);

    expect(
      consentInputSchema.safeParse({ prefs: true, analytics: true, extra: 1 }).success
    ).toBe(false);
  });

  it("caps topSections to 6 entries and rejects oversized site_prefs", () => {
    const sections: KnownSectionId[] = [
      "top",
      "mission",
      "journal",
      "log",
      "engines",
      "subsystems",
      "sponsors",
      "outreach",
    ];
    let map: Partial<Record<KnownSectionId, number>> = {};
    for (const s of sections) {
      map = incrementTopSections(map, s);
    }
    expect(Object.keys(map).length).toBe(MAX_TOP_SECTIONS);

    const validPrefs = prefsSchema.safeParse({
      motion: "reduced",
      slideshowAutoplay: false,
      lastSection: "journal",
      topSections: map,
    });
    expect(validPrefs.success).toBe(true);

    // Build an intentionally oversized preferences payload (>500 bytes).
    expect(
      prefsSchema.safeParse({
        motion: "auto",
        slideshowAutoplay: true,
        topSections: {
          top: 9999,
          mission: 9999,
          journal: 9999,
          log: 9999,
          engines: 9999,
          subsystems: 9999,
          sponsors: 9999,
        },
      }).success
    ).toBe(false);
  });

  it("detects Sec-GPC and DNT headers and reads server cookies safely", () => {
    expect(hasGpcOrDnt({ get: (k) => (k === "sec-gpc" ? "1" : null) })).toBe(true);
    expect(hasGpcOrDnt({ get: (k) => (k === "dnt" ? "1" : null) })).toBe(true);
    expect(hasGpcOrDnt({ get: () => null })).toBe(false);

    const badCookies = { get: () => ({ name: "site_consent", value: "{bad" }) };
    expect(getServerConsent(badCookies)).toBeNull();
    expect(getServerPrefs(badCookies)).toEqual({
      motion: "auto",
      slideshowAutoplay: true,
      topSections: {},
    });

    const opts = buildCookieOptions(3600);
    expect(opts.sameSite).toBe("lax");
    expect(opts.path).toBe("/");
    expect(opts.maxAge).toBe(3600);
  });
});

// Section tracking schemas, DevStore aggregation, retention, and API endpoints.
describe("section tracking validation and DevStore", () => {
  it("accepts valid tracking batch and rejects unknown routes, sections, or >60s dwell", () => {
    expect(
      trackBatchSchema.safeParse({
        events: [{ route: "/", section: "journal", views: 1, dwellMs: 4200 }],
      }).success
    ).toBe(true);

    expect(
      trackBatchSchema.safeParse({
        events: [{ route: "/unknown", section: "journal", views: 1, dwellMs: 100 }],
      }).success
    ).toBe(false);

    expect(
      trackBatchSchema.safeParse({
        events: [{ route: "/", section: "journal", views: 1, dwellMs: 65_000 }],
      }).success
    ).toBe(false);
  });

  it("aggregates views and average dwell time in DevStore", async () => {
    const store = new DevStore();
    await store.recordBatch([
      { route: "/", section: "journal", views: 1, dwellMs: 2000 },
      { route: "/", section: "journal", views: 1, dwellMs: 4000 },
    ]);

    const top = await store.getTopSections(7);
    expect(top).toEqual([
      { route: "/", section: "journal", views: 2, avgDwellMs: 3000 },
    ]);
    expect(await store.deleteOlderThan(400)).toBe(0);
  });

  it("POST /api/consent sets cookie and deletes site_prefs when prefs=false", async () => {
    const res = await postConsent(
      new Request("http://localhost/api/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prefs: false, analytics: false }),
      })
    );
    expect(res.status).toBe(200);
    const setCookie = res.headers.get("set-cookie") ?? "";
    expect(setCookie).toContain("site_consent=");
    expect(setCookie).toContain("site_prefs=;");
  });

  it("POST /api/track returns 204 for valid batches and bot user-agents", async () => {
    const res = await postTrack(
      new Request("http://localhost/api/track", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "user-agent": "Mozilla/5.0",
        },
        body: JSON.stringify({
          events: [{ route: "/", section: "mission", views: 1, dwellMs: 1500 }],
        }),
      })
    );
    expect(res.status).toBe(204);

    const botRes = await postTrack(
      new Request("http://localhost/api/track", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "user-agent": "Googlebot/2.1",
        },
        body: "{}",
      })
    );
    expect(botRes.status).toBe(204);
  });

  it("selects RedisStore when Upstash env keys are configured and aggregates daily hashes", async () => {
    expect(getRedisClient()).toBeNull();
    expect(getStatsStore()).toBeInstanceOf(DevStore);

    process.env.UPSTASH_REDIS_REST_URL = "https://example.upstash.io";
    process.env.UPSTASH_REDIS_REST_TOKEN = "test-token";
    resetRedisClient();

    expect(getRedisClient()).not.toBeNull();
    const store = getStatsStore();
    expect(store).toBeInstanceOf(RedisStore);

    await store.recordBatch([
      { route: "/", section: "top", views: 2, dwellMs: 5000 },
    ]);
    expect(mockPipeline.hincrby).toHaveBeenCalledTimes(2);
    expect(mockPipeline.expire).toHaveBeenCalledTimes(1);

    mockPipeline.exec.mockResolvedValueOnce([
      { "/|top:views": 4, "/|top:dwell": 10000 },
    ]);
    const top = await store.getTopSections(1);
    expect(top).toEqual([
      { route: "/", section: "top", views: 4, avgDwellMs: 2500 },
    ]);
  });
});
