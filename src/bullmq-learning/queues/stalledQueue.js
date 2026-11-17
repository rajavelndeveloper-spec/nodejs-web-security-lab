import { Queue } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

export const stalledQueue = new Queue("stalled-queue", {
  connection: queueRedisConnection,
});