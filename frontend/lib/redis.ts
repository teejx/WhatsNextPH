import { Redis } from '@upstash/redis';

let redisClient: Redis | null = null;

/**
 * Returns a shared Upstash Redis client initialized from
 * UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN,
 * or null when those environment variables are not configured.
 */
export function getRedisClient(): Redis | null {
  if (redisClient) return redisClient;

  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return null;
  }

  redisClient = Redis.fromEnv();
  return redisClient;
}
