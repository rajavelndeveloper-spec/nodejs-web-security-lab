import { Worker } from "bullmq";
import { workerRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "stalled-queue",
  async (job) => {
    console.log("CPU worker started job:", job.id);

    const start = Date.now();

    // Deliberately block the event loop for 15 seconds
    while (Date.now() - start < 15000) {
      // Simulating CPU-intensive work
    }

    console.log("CPU-intensive task finished!");

    return {
      success: true,
      processedBy: "CPU worker",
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
  console.log("CPU worker active:", job.id);
});

worker.on("stalled", (jobId) => {
  console.log("CPU worker detected stalled job:", jobId);
});

worker.on("completed", (job) => {
  console.log("CPU worker completed:", job.id);
});

worker.on("failed", (job, error) => {
  console.log("CPU worker failed:", job?.id, error.message);
});

console.log("CPU worker started...");