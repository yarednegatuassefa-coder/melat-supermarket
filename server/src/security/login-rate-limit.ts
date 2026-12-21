export interface LoginRateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

interface Bucket {
  count: number;
  resetAt: number;
}

interface LoginRateLimiterOptions {
  limit?: number;
  windowMs?: number;
  maxKeys?: number;
}

export function createLoginRateLimiter(options: LoginRateLimiterOptions = {}) {
  const limit = options.limit ?? 20;
  const windowMs = options.windowMs ?? 10 * 60 * 1000;
  const maxKeys = options.maxKeys ?? 10_000;
  const buckets = new Map<string, Bucket>();

  function pruneExpired(now: number) {
    for (const [key, bucket] of buckets) {
      if (now >= bucket.resetAt) buckets.delete(key);
    }
  }

  return function check(key: string, now = Date.now()): LoginRateLimitResult {
    const normalizedKey = key.trim() || "unknown";
    let bucket = buckets.get(normalizedKey);

    if (!bucket || now >= bucket.resetAt) {
      if (buckets.size >= maxKeys) pruneExpired(now);
      if (buckets.size >= maxKeys && !bucket) {
        return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil(windowMs / 1000)) };
      }
      bucket = { count: 0, resetAt: now + windowMs };
      buckets.set(normalizedKey, bucket);
    }

    bucket.count += 1;
    return {
      allowed: bucket.count <= limit,
      retryAfterSeconds: bucket.count <= limit
        ? 0
        : Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  };
}

// The Melat API is intentionally a single local server process in V1.
// This process-local throttle complements the persistent per-account lockout
// in PostgreSQL; it is not a distributed limiter for multi-instance hosting.
export const checkLoginRateLimit = createLoginRateLimiter();
