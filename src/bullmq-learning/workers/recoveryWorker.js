import { Worker } from "bullmq";
import { workerRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "stalled-queue",
  async (job) => {
    console.log("Recovery worker picked up the job!");

    console.log("Job ID:", job.id);
    console.log("Order ID:", job.data.orderId);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Order processed successfully by recovery worker!");

    return {
      success: true,
      recovered: true,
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

worker.on("stalled", (jobId) => {
  console.log(`Detected stalled job: ${jobId}`);
});

worker.on("completed", (job) => {
  console.log(`Recovered job ${job.id} completed`);
});

worker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

console.log("Recovery worker started...");