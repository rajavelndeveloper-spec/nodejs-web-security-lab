import { Worker } from "bullmq";
import { workerRedisConnection } from "../config/redis.js";

const processorUrl = new URL(
  "./processors/cpuProcessor.cjs",
  import.meta.url
);

const worker = new Worker(
  "stalled-queue",
  processorUrl,
  {
    connection: workerRedisConnection,
    lockDuration: 10000,
    stalledInterval: 5000,
    maxStalledCount: 1,
  }
);

worker.on("active", (job) => {
  console.log("Sandbox worker active:", job.id);
});

worker.on("completed", (job, result) => {
  console.log("Sandbox worker completed:", job.id);
  console.log("Result:", result);
});

worker.on("failed", (job, error) => {
  console.log("Sandbox worker failed:", job?.id, error.message);
});

worker.on("error", (error) => {
  console.error("Worker error:", error);
});

// console.log("Sandbox worker started...");

// -Practised sandboxed processors for CPU-intensive tasks and verified successful job completion without lock expiration.
// -Implemented centralized Redis configuration using environment variables and dotenv for BullMQ production setup.
// -Configured Redis persistence and reliability using Docker Compose, AOF, appendfsync, and noeviction.
// -Implemented separate Redis connection configurations for Queue producers and Workers, including retry and reconnection strategies.
// -Implemented Redis connection error handling, HTTP 503 responses, and tested worker recovery after Redis restarts.