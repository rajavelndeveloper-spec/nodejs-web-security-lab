import { Queue } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

export const priorityQueue = new Queue("priority-queue", {
  connection: queueRedisConnection,
});