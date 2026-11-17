import { Queue } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

export const rateLimitQueue = new Queue("rate-limit-queue", {
  connection: queueRedisConnection,
});
