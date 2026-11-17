import { Worker } from "bullmq";
import { workerRedisConnection } from "../config/redis.js";

// Temporary storage for this demonstration
const processedPayments = new Map();

const worker = new Worker(
  "idempotency-queue",
  async (job) => {
    const { orderId, amount, idempotencyKey } = job.data;

    console.log("Processing job:", job.id);
    console.log("Idempotency key:", idempotencyKey);

    // Check whether this payment was already processed
    if (processedPayments.has(idempotencyKey)) {
      console.log("Duplicate payment detected!");
      console.log("Returning previous payment result.");

      return {
        ...processedPayments.get(idempotencyKey),
        duplicate: true,
      };
    }

    console.log("Processing payment...");

    // Simulate payment gateway request
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const paymentResult = {
      orderId,
      amount,
      status: "success",
      paymentId: `PAY-${orderId}`,
    };

    // Store the result after successful payment
    processedPayments.set(idempotencyKey, paymentResult);

    console.log("Payment successful!");

    return {
      ...paymentResult,
      duplicate: false,
    };
  },
  {
    connection: workerRedisConnection,
    concurrency: 1,
  }
);

worker.on("completed", (job, result) => {
  console.log(`Job ${job.id} completed`);
  console.log("Result:", result);
});

worker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

console.log("Idempotency worker started...");