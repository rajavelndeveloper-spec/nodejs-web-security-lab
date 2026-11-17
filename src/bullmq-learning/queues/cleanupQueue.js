import { Queue } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

export const cleanupQueue = new Queue("cleanup-queue", {
  connection: queueRedisConnection,
});
