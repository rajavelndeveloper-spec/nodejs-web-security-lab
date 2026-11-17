import { Queue } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

export const idempotencyQueue = new Queue("idempotency-queue", {
  connection: queueRedisConnection,
});