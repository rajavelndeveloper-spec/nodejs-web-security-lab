import { Worker } from "bullmq";
import { workerRedisConnection } from "../config/redis.js";

const concurrency = Number(
  process.env.WORKER_CONCURRENCY || 2
);

const worker = new Worker(
  "email-queue",

  async (job) => {

    console.log(
      `[Worker ${process.pid}] Started job ${job.id}`
    );

    await new Promise(resolve =>
      setTimeout(resolve, 3000)
    );

    console.log(
      `[Worker ${process.pid}] Completed job ${job.id}`
    );

    return {
      success: true
    };
  },

  {
    connection: workerRedisConnection,
    concurrency
  }
);

console.log(
  `Worker process ${process.pid} started with concurrency ${concurrency}`
);

worker.on("error", (error) => {
  console.error("[EMAIL WORKER ERROR]", error.message);
});

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, error) => {
  console.error(`Job ${job?.id} failed:`, error.message);
});