import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export interface RateLimitResult {
  success: boolean;
  remaining: number;
  reset: number;
}

const memoryBuckets = new Map<string, { count: number; reset: number }>();

let upstashLimiter: Ratelimit | null | undefined;

// Lazily create an Upstash sliding-window limiter when Redis credentials are configured.
function getUpstashLimiter(): Ratelimit | null {
  if (upstashLimiter !== undefined) return upstashLimiter;

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    upstashLimiter = null;
    return null;
  }

  upstashLimiter = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(10, "60 s"),
    analytics: false,
  });
  return upstashLimiter;
}

// Check rate limit using Upstash Redis in production or an in-memory window locally.
export async function checkRateLimit(
  key: string,
  maxRequests = 10,
  windowMs = 60_000
): Promise<RateLimitResult> {
  const remote = getUpstashLimiter();
  if (remote) {
    const res = await remote.limit(key);
    return {
      success: res.success,
      remaining: res.remaining,
      reset: res.reset,
    };
  }

  const now = Date.now();
  const entry = memoryBuckets.get(key);
  if (!entry || entry.reset <= now) {
    memoryBuckets.set(key, { count: 1, reset: now + windowMs });
    return { success: true, remaining: maxRequests - 1, reset: now + windowMs };
  }

  entry.count += 1;
  return {
    success: entry.count <= maxRequests,
    remaining: Math.max(0, maxRequests - entry.count),
    reset: entry.reset,
  };
}

// Clear in-memory rate-limit state between unit tests.
export function resetInMemoryRateLimit(): void {
  memoryBuckets.clear();
}
