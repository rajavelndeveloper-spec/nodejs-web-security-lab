import { Queue } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

export const errorQueue = new Queue("error-queue", {
  connection: queueRedisConnection,
});