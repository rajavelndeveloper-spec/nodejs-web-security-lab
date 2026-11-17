import { Worker } from "bullmq";
import { workerRedisConnection } from "../config/redis.js";
console.log("Process ID:", process.pid);

const worker = new Worker(
  "stalled-queue",
  async (job) => {
    console.log(`Started processing job: ${job.id}`);
    console.log("Order ID:", job.data.orderId);

    // Simulate long-running processing
    await new Promise((resolve) => setTimeout(resolve, 60000));

    console.log("Order processed successfully!");

    return {
      success: true,
      orderId: job.data.orderId,
    };
  },
  {
    connection: workerRedisConnection,
    lockDuration: 10000,
    stalledInterval: 5000,
    maxStalledCount: 1,
  }
);

worker.on("active", (job) => {
  console.log(`Job ${job.id} is active`);
});

worker.on("stalled", (jobId) => {
  console.log(`Job ${jobId} detected as stalled!`);
});

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

console.log("Crash test worker started...");