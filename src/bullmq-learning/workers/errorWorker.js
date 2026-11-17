import { Worker, UnrecoverableError } from "bullmq";
import { workerRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "error-queue",
  async (job) => {
    console.log(`Processing: ${job.data.email}`);
    console.log(`Attempt: ${job.attemptsMade + 1}`);

    // Permanent validation error
    if (!job.data.email.includes("@") || job.data.email === "invalid-email") {
      throw new UnrecoverableError("Invalid email address");
    }

    // Simulate a temporary service failure
    if (
      job.data.simulateTemporaryFailure &&
      job.attemptsMade < 2
    ) {
      console.log("Email service temporarily unavailable");

      throw new Error("Temporary email service error");
    }

    console.log("Email sent successfully!");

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
  console.log(
    `Job ${job?.id} failed:`,
    error.message
  );
});

console.log("Error handling worker started...");