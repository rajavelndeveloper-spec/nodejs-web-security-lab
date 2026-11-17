import { Worker } from "bullmq";
import { workerRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "order-queue",
  async (job) => {
    console.log(`Started: ${job.name}`);

    // Child 1: Validate payment
    // if (job.name === "validate-payment") {
    //   await new Promise((resolve) => setTimeout(resolve, 3000));

    //   console.log("Payment validated!");

    //   return {
    //     paymentStatus: "success",
    //     amount: job.data.amount,
    //   };
    // }
    if (job.name === "validate-payment") {
      console.log("Validating payment...");

      await new Promise((resolve) => setTimeout(resolve, 1000));

      throw new Error("Payment gateway unavailable");
    }

    // Child 2: Check inventory
    if (job.name === "check-inventory") {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Inventory available!");

      return {
        inventoryStatus: "available",
        product: job.data.product,
      };
    }

    // Parent: Complete order
    if (job.name === "complete-order") {
      const childrenResults = await job.getChildrenValues();

      console.log("All child jobs completed!");
      console.log("Children results:", childrenResults);

      console.log(
        `Order ${job.data.orderId} completed for ${job.data.customer}`,
      );

      return {
        orderStatus: "completed",
        orderId: job.data.orderId,
      };
    }
  },
  {
    connection: workerRedisConnection,
    concurrency: 1,
  },
);

worker.on("completed", (job) => {
  console.log(`Completed job: ${job.name}`);
});

worker.on("failed", (job, error) => {
  console.log(`Failed job: ${job?.name}`, error.message);
});

console.log("Order worker started...");
