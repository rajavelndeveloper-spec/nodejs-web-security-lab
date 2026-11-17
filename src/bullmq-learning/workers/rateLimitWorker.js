import { Worker } from "bullmq";
import { workerRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "rate-limit-queue",

  async (job) => {

    console.log(
      `Started: ${job.id} - ${job.data.email}`,
      new Date().toLocaleTimeString()
    );

    // Simulate email sending
    await new Promise(resolve =>
      setTimeout(resolve, 500)
    );

    console.log(
      `Completed: ${job.id} - ${job.data.email}`,
      new Date().toLocaleTimeString()
    );

    return {
      success: true
    };
  },

  {
    connection: workerRedisConnection,
    concurrency: 5,
    limiter: {
      max: 2,
      duration: 5000
    }
  }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

console.log("Rate limit worker started...");