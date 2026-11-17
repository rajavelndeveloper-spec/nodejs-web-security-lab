import { Queue } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

export const emailQueue = new Queue("email-queue", {
  connection: queueRedisConnection,
});

emailQueue.on("error", (error) => {
  console.error("[EMAIL QUEUE ERROR]", error.message);
});