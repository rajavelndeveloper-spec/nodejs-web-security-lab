import express from "express";
import { emailQueue } from "./queues/emailQueue.js";
import { rateLimitQueue } from "./queues/rateLimitQueue.js";
import { priorityQueue } from "./queues/priorityQueue.js";
import { FlowProducer } from "bullmq";
import { orderQueue } from "./queues/orderQueue.js";
import { errorQueue } from "./queues/errorQueue.js";
import { cleanupQueue } from "./queues/cleanupQueue.js";
import { stalledQueue } from "./queues/stalledQueue.js";
import { idempotencyQueue } from "./queues/idempotencyQueue.js";
import { queueRedisConnection } from "./config/redis.js";

const app = express();
const flowProducer = new FlowProducer({
  connection: queueRedisConnection,
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Form data: username=Raj&address[city]=Chennai&address[state]=TamilNadu
// Result (req.body):
// {
//     username: "Raj",
//     address: {
//         city: "Chennai",
//         state: "TamilNadu"
//     }
// }

// Add job
// app.post("/send-email", async (req, res) => {
//   try {
//     const { email, name } = req.body;

//     const job = await emailQueue.add(
//       "welcome-email",
//       {
//         email,
//         name,
//       },
//       {
//         attempts: 3,

//         backoff: {
//           type: "exponential",
//           delay: 2000,
//         },
//       },
//     );

//     res.status(201).json({
//       message: "Email job added successfully",
//       jobId: job.id,
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });
app.post("/send-email", async (req, res) => {
  try {
    const { email, name } = req.body;

    const job = await emailQueue.add("welcome-email", {
      email,
      name,
    });

    res.status(201).json({
      message: "Email job added successfully",
      jobId: job.id,
    });
  } catch (error) {
    console.error("Failed to add email job:", error.message);

    res.status(503).json({
      message: "Background job service is temporarily unavailable",
      error: error.message,
    });
  }
});

// Check job status
app.get("/jobs/:id", async (req, res) => {
  try {
    const job = await emailQueue.getJob(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    const state = await job.getState();

    res.json({
      jobId: job.id,
      jobName: job.name,
      data: job.data,
      state,
      result: job.returnvalue,
      failedReason: job.failedReason,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Schedule a one-time task reminder
app.post("/schedule-reminder", async (req, res) => {
  try {
    const { employeeEmail, taskName } = req.body;

    const job = await emailQueue.add(
      "task-reminder",
      {
        employeeEmail,
        taskName,
      },
      {
        delay: 1 * 60 * 1000,
      },
    );

    res.status(201).json({
      message: "Reminder scheduled successfully",
      jobId: job.id,
      scheduledAfter: "10 minutes",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/add-bulk-emails", async (req, res) => {
  try {
    const jobs = await emailQueue.addBulk([
      {
        name: "welcome-email",
        data: { email: "arun@gmail.com" },
      },
      {
        name: "welcome-email",
        data: { email: "ravi@gmail.com" },
      },
      {
        name: "welcome-email",
        data: { email: "kumar@gmail.com" },
      },
      {
        name: "welcome-email",
        data: { email: "priya@gmail.com" },
      },
      {
        name: "welcome-email",
        data: { email: "john@gmail.com" },
      },
    ]);

    res.status(201).json({
      message: "Five jobs added successfully",
      jobIds: jobs.map((job) => job.id),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/add-rate-limit-jobs", async (req, res) => {
  try {
    const jobs = await rateLimitQueue.addBulk([
      {
        name: "send-email",
        data: { email: "arun@gmail.com" },
      },
      {
        name: "send-email",
        data: { email: "ravi@gmail.com" },
      },
      {
        name: "send-email",
        data: { email: "kumar@gmail.com" },
      },
      {
        name: "send-email",
        data: { email: "priya@gmail.com" },
      },
      {
        name: "send-email",
        data: { email: "john@gmail.com" },
      },
    ]);

    res.status(201).json({
      message: "Five jobs added",
      jobIds: jobs.map((job) => job.id),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/add-priority-jobs", async (req, res) => {
  try {
    const jobs = await priorityQueue.addBulk([
      {
        name: "send-email",
        data: { email: "normal@gmail.com", type: "Normal" },
        opts: { priority: 10 },
      },
      {
        name: "send-email",
        data: { email: "welcome@gmail.com", type: "Welcome" },
        opts: { priority: 5 },
      },
      {
        name: "send-email",
        data: { email: "password@gmail.com", type: "Password Reset" },
        opts: { priority: 1 },
      },
      {
        name: "send-email",
        data: { email: "promotion@gmail.com", type: "Promotion" },
        opts: { priority: 10 },
      },
      {
        name: "send-email",
        data: { email: "important@gmail.com", type: "Important" },
        opts: { priority: 3 },
      },
    ]);

    res.status(201).json({
      message: "Priority jobs added successfully",
      jobIds: jobs.map((job) => job.id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/create-order", async (req, res) => {
  try {
    const flow = await flowProducer.add({
      name: "complete-order",
      queueName: "order-queue",

      data: {
        orderId: 101,
        customer: "Arun",
      },

      children: [
        {
          name: "validate-payment",
          queueName: "order-queue",
          data: {
            orderId: 101,
            amount: 2500,
          },
          opts:{
            attempts :2,
            backoff : {
              type : 'fixed',
              delay : 1000
            },
            failParentOnFailure : true,
            // ignoreDependencyOnFailure: true	Failed dependency is ignored; parent can proceed once other dependencies resolve
          }
        },
        {
          name: "check-inventory",
          queueName: "order-queue",
          data: {
            orderId: 101,
            product: "Laptop",
          },
        },
      ],
    });

    res.status(201).json({
      message: "Order flow created successfully",
      parentJobId: flow.job.id,
      parentState: await flow.job.getState(),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/order-status/:id", async (req, res) => {
  try {
    const job = await orderQueue.getJob(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Order job not found",
      });
    }

    res.json({
      jobId: job.id,
      jobName: job.name,
      state: await job.getState(),
      result: job.returnvalue,
      failedReason: job.failedReason,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/test-error-handling", async (req, res) => {
  try {
    const jobs = await errorQueue.addBulk([
      {
        name: "send-email",
        data: {
          email: "arun@gmail.com",
          simulateTemporaryFailure: true,
        },
        opts: {
          attempts: 3,
          backoff: {
            type: "fixed",
            delay: 2000,
          },
          removeOnFail: false,
        },
      },
      {
        name: "send-email",
        data: {
          email: "invalid-email",
          simulateTemporaryFailure: false,
        },
        opts: {
          attempts: 3,
          backoff: {
            type: "fixed",
            delay: 2000,
          },
          removeOnFail: false,
        },
      },
    ]);

    res.status(201).json({
      message: "Error handling test jobs added",
      jobs: jobs.map((job) => ({
        id: job.id,
        email: job.data.email,
      })),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/error-job/:id", async (req, res) => {
  try {
    const job = await errorQueue.getJob(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.json({
      jobId: job.id,
      jobName: job.name,
      email: job.data.email,
      state: await job.getState(),
      attemptsMade: job.attemptsMade,
      failedReason: job.failedReason,
      stacktrace: job.stacktrace,
      result: job.returnvalue,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/retry-error-job/:id", async (req, res) => {
  try {
    const job = await errorQueue.getJob(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    const state = await job.getState();

    if (state !== "failed") {
      return res.status(400).json({
        message: `Cannot retry job in ${state} state`,
      });
    }

    // Fix the invalid email data before retrying
    await job.updateData({
      ...job.data,
      email: "corrected@gmail.com",
    });

    // Manually move the failed job back to waiting
    // await job.retry();
    await job.retry("failed", {
      resetAttemptsMade: true,
    });

    res.json({
      message: "Job manually retried successfully",
      jobId: job.id,
      state: await job.getState(),
      updatedEmail: job.data.email,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/add-cleanup-jobs", async (req, res) => {
  try {
    const jobs = await cleanupQueue.addBulk([
      {
        name: "auto-remove",
        data: {
          email: "auto@gmail.com",
          shouldFail: false,
        },
        opts: {
          removeOnComplete: true,
        },
      },
      {
        name: "keep-job-1",
        data: {
          email: "one@gmail.com",
          shouldFail: false,
        },
        opts: {
          removeOnComplete: 2,
        },
      },
      {
        name: "keep-job-2",
        data: {
          email: "two@gmail.com",
          shouldFail: false,
        },
        opts: {
          removeOnComplete: 2,
        },
      },
      {
        name: "keep-job-3",
        data: {
          email: "three@gmail.com",
          shouldFail: false,
        },
        opts: {
          removeOnComplete: 2,
        },
      },
      {
        name: "failed-job",
        data: {
          email: "failed@gmail.com",
          shouldFail: true,
        },
        opts: {
          attempts: 1,
          removeOnFail: false,
        },
      },
    ]);

    res.status(201).json({
      message: "Cleanup test jobs added",
      jobIds: jobs.map((job) => job.id),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/cleanup-job/:id", async (req, res) => {
  try {
    const job = await cleanupQueue.getJob(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found - possibly removed",
      });
    }

    res.json({
      jobId: job.id,
      name: job.name,
      state: await job.getState(),
      result: job.returnvalue,
      failedReason: job.failedReason,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.delete("/clean-completed-jobs", async (req, res) => {
  try {
    const removedJobs = await cleanupQueue.clean(
      0,
      100,
      "completed"
    );

    res.json({
      message: "Completed jobs cleaned",
      removedCount: removedJobs.length,
      removedJobIds: removedJobs,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/add-waiting-jobs", async (req, res) => {
  try {
    const jobs = await cleanupQueue.addBulk([
      {
        name: "waiting-job-1",
        data: { email: "one@gmail.com" },
      },
      {
        name: "waiting-job-2",
        data: { email: "two@gmail.com" },
      },
      {
        name: "waiting-job-3",
        data: { email: "three@gmail.com" },
      },
    ]);

    res.status(201).json({
      message: "Waiting jobs added",
      jobIds: jobs.map((job) => job.id),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.delete("/drain-queue", async (req, res) => {
  try {
    await cleanupQueue.drain();

    res.json({
      message: "Waiting jobs removed successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.delete("/obliterate-queue", async (req, res) => {
  try {
    await cleanupQueue.obliterate();

    res.json({
      message: "Queue completely deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/cleanup-queue-stats", async (req, res) => {
  try {
    const counts = await cleanupQueue.getJobCounts(
      "wait",
      "active",
      "completed",
      "failed",
      "delayed"
    );

    res.json(counts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.delete("/remove-cleanup-job/:id", async (req, res) => {
  try {
    const job = await cleanupQueue.getJob(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    const state = await job.getState();

    if (state === "active") {
      return res.status(400).json({
        message: "Cannot remove an active job",
      });
    }

    await job.remove();

    res.json({
      message: "Job removed successfully",
      jobId: job.id,
      previousState: state,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/list-cleanup-jobs", async (req, res) => {
  try {
    const jobs = await cleanupQueue.getJobs(
      ["waiting", "active", "completed", "failed", "delayed"],
      0,
      49
    );

    const result = await Promise.all(
      jobs.map(async (job) => ({
        id: job.id,
        name: job.name,
        email: job.data.email,
        state: await job.getState(),
      }))
    );

    res.json({
      total: result.length,
      jobs: result,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/add-stalled-job", async (req, res) => {
  try {
    const job = await stalledQueue.add(
      "process-order",
      {
        orderId: 501,
        customer: "Arun",
      }
    );

    res.status(201).json({
      message: "Stalled test job added",
      jobId: job.id,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/add-cpu-job", async (req, res) => {
  try {
    const job = await stalledQueue.add("cpu-intensive-task", {
      taskName: "Heavy calculation",
    });

    res.status(201).json({
      message: "CPU-intensive job added",
      jobId: job.id,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/add-duplicate-payment-jobs", async (req, res) => {
  try {
    const paymentData = {
      orderId: 501,
      amount: 5000,
      idempotencyKey: "payment-order-501",
    };

    const jobs = await idempotencyQueue.addBulk([
      {
        name: "process-payment",
        data: paymentData,
      },
      {
        name: "process-payment",
        data: paymentData,
      },
    ]);

    res.status(201).json({
      message: "Two payment jobs added",
      jobIds: jobs.map((job) => job.id),
      idempotencyKey: paymentData.idempotencyKey,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
