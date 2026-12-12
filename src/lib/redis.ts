import { Redis } from "@upstash/redis";

let cachedClient: Redis | null | undefined;

// Lazily create a shared Upstash Redis REST client when env credentials are set.
export function getRedisClient(): Redis | null {
  if (cachedClient !== undefined) return cachedClient;

  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) {
    cachedClient = null;
    return null;
  }

  // Disable multi-second retry backoff so offline/unreachable Redis falls back quickly.
  cachedClient = new Redis({ url, token, retry: { retries: 0 } });
  return cachedClient;
}

// Clear the cached Redis client between unit tests when env vars change.
export function resetRedisClient(): void {
  cachedClient = undefined;
}
