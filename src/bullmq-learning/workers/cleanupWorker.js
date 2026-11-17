import { Worker } from "bullmq";
import { workerRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "cleanup-queue",
  async (job) => {
    console.log(`Processing: ${job.name}`);
    console.log(`Email: ${job.data.email}`);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (job.data.shouldFail) {
      throw new Error("Simulated email failure");
    }

    console.log(`Completed: ${job.name}`);

    return {
      success: true,
      email: job.data.email,
    };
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

console.log("Cleanup worker started...");