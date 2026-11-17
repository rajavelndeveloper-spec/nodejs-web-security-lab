import "dotenv/config";

const commonRedisConfig = {
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: Number(process.env.REDIS_PORT || 6379),

  username: process.env.REDIS_USERNAME || undefined,
  password: process.env.REDIS_PASSWORD || undefined,

  retryStrategy(times) {
    return Math.min(times * 1000, 20000);
  },

  ...(process.env.REDIS_TLS === "true"
    ? { tls: {} }
    : {}),
};

// Used by API producers and queues
export const queueRedisConnection = {
  ...commonRedisConfig,
  maxRetriesPerRequest: 3,
  enableOfflineQueue: false,
};

// Used by background workers and QueueEvents
export const workerRedisConnection = {
  ...commonRedisConfig,
  maxRetriesPerRequest: null,
};