import { Ratelimit } from "@upstash/ratelimit";
import { getRedisClient } from "@/lib/redis";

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

  const redis = getRedisClient();
  if (!redis) {
    upstashLimiter = null;
    return null;
  }

  upstashLimiter = new Ratelimit({
    redis,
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
    try {
      // Bound remote Redis latency so unreachable networks fall back to memory within 800ms.
      const res = await Promise.race([
        remote.limit(key),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("Rate limit timeout")), 800)
        ),
      ]);
      return {
        success: res.success,
        remaining: res.remaining,
        reset: res.reset,
      };
    } catch {
      // Fall back to in-memory rate limiting if Upstash Redis is unreachable.
    }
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
