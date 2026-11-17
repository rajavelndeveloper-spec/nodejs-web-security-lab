import { Worker } from "bullmq";
import { workerRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "priority-queue",
  async (job) => {
    console.log(
      `Processing: ${job.data.type} | Email: ${job.data.email} | Priority: ${job.opts.priority}`
    );

    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(`Completed: ${job.data.type}`);

    return { success: true };
  },
  {
    connection: workerRedisConnection,
    concurrency: 1,
  }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

console.log("Priority worker started...");