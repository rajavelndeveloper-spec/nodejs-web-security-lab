import { Queue } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

export const orderQueue = new Queue("order-queue", {
  connection: queueRedisConnection,
});