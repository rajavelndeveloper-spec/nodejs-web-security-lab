# BullMQ with Node.js – Practical Learning

A hands-on learning project to understand BullMQ, Redis, background job processing, retries, delayed jobs, and recurring job scheduling using Node.js.

The goal is to understand how background job processing works in real-world applications by implementing practical examples.

---

## 1. Technologies Used

- Node.js – Backend runtime
- Express.js – REST API development
- BullMQ – Background job processing
- Redis – Queue storage and job management
- ioredis – Redis client used by BullMQ
- Docker – Running Redis locally
- Postman – API testing

---

## 2. Project Architecture

Our application follows a Producer–Queue–Worker architecture.

### Components

| Component | Responsibility |
|---|---|
| Producer | Adds jobs to the queue |
| Queue | Manages jobs |
| Redis | Stores queue and job information |
| Worker | Picks up and processes jobs |
| Job | Contains job name and payload |
| QueueEvents | Monitors queue-wide events |

### Workflow

1. Client sends a request to the Express API.
2. API adds a job to the BullMQ queue.
3. BullMQ stores the job information in Redis.
4. Worker picks up the available job.
5. Worker processes the job.
6. Job becomes completed or failed.

---

## 3. Project Setup

### Step 1: Create the project

```bash
mkdir bullmq-learning
cd bullmq-learning

npm init -y

npm install bullmq express ioredis
npm install -D nodemon
```

### Step 2: Configure package.json

Add ES Module support and scripts.

```json
{
  "type": "module",
  "scripts": {
    "dev": "nodemon server.js",
    "worker": "nodemon worker.js",
    "schedule": "node schedule.js"
  }
}
```

### Step 3: Configure Redis using Docker

Create `docker-compose.yml`.

```yaml
services:
  redis:
    image: redis:7
    container_name: bullmq-redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    command: redis-server --appendonly yes

volumes:
  redis_data:
```

Start Redis:

```bash
docker compose up -d
```

Verify Redis:

```bash
docker exec -it bullmq-redis redis-cli ping
```

Expected output:

```text
PONG
```

### Important dependency note

Initially, BullMQ reported:

```text
BullMQ could not load the optional 'ioredis' package.
```

Solution:

```bash
npm install ioredis
```

When using connection options directly with BullMQ, ioredis must be installed.

---

# Lesson 1 – BullMQ Fundamentals and First Job

## 1. What is BullMQ?

BullMQ is a Node.js library used for background job processing with Redis.

It allows applications to execute time-consuming operations outside the main API request.

### Real-world example

When a user registers:

1. Save user information in PostgreSQL.
2. Add a welcome email job to BullMQ.
3. Worker processes the job.
4. Send the welcome email in the background.

The API does not need to wait for the email operation.

## 2. Create the Queue

File: `queues/emailQueue.js`

```js
import { Queue } from "bullmq";

export const emailQueue = new Queue("email-queue", {
  connection: {
    host: "127.0.0.1",
    port: 6379
  }
});
```

### Explanation

- `Queue` creates a BullMQ queue.
- `email-queue` is the queue name.
- `connection` contains Redis connection details.

## 3. Create the Producer

File: `server.js`

```js
import express from "express";
import { emailQueue } from "./queues/emailQueue.js";

const app = express();

app.use(express.json());

app.post("/send-email", async (req, res) => {
  try {
    const { email, name } = req.body;

    const job = await emailQueue.add("welcome-email", {
      email,
      name
    });

    res.status(201).json({
      message: "Email job added successfully",
      jobId: job.id
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

### Important method

```js
await emailQueue.add("welcome-email", {
  email: "arun@gmail.com",
  name: "Arun"
});
```

The first argument is the job name.

The second argument is the job payload.

## 4. Create the Worker

File: `worker.js`

```js
import { Worker } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "email-queue",

  async (job) => {

    console.log("Processing job:", job.id);
    console.log("Job name:", job.name);

    console.log("Email:", job.data.email);
    console.log("Name:", job.data.name);

    // Simulate email processing
    await new Promise(resolve =>
      setTimeout(resolve, 3000)
    );

    console.log("Email sent successfully!");

    return {
      success: true
    };

  },

  {
    connection: {
      host: "127.0.0.1",
      port: 6379
    }
  }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

console.log("Email worker started...");
```

Note: Email delivery is simulated. Actual email integration has not been implemented yet.

## 5. Why run API and Worker separately?

We run the API and Worker in two separate terminals because they perform different responsibilities.

**API:**

- Receives client requests.
- Adds jobs to Redis.
- Returns responses immediately.

**Worker:**

- Listens for jobs.
- Processes background tasks.
- Handles success and failure events.

This separation allows us to scale API servers and workers independently.

## 6. Run the application

Terminal 1:

```bash
npm run dev
```

Terminal 2:

```bash
npm run worker
```

## 7. Test using Postman

Request:

```http
POST http://localhost:3000/send-email
```

Body:

```json
{
  "email": "arun@gmail.com",
  "name": "Arun"
}
```

Expected API response:

```json
{
  "message": "Email job added successfully",
  "jobId": "1"
}
```

Expected worker output:

```text
Email worker started...

Processing job: 1
Job name: welcome-email
Email: arun@gmail.com
Name: Arun

Email sent successfully!
Job 1 completed
```

### Concepts learned

- Queue
- Producer
- Worker
- Job
- Redis connection
- Job payload
- Background processing
- Separation of API and Worker

---

# Lesson 2 – Job Lifecycle and Job Management

## 1. Job Lifecycle

A job moves through different states during its execution.

Important states:

| State | Description |
|---|---|
| Waiting | Job is waiting for a worker |
| Active | Worker is processing the job |
| Completed | Job processed successfully |
| Failed | Job processing failed |
| Delayed | Job is scheduled for later execution |
| Waiting-children | Job is waiting for dependent jobs |

Basic workflow:

```text
Waiting
   |
   v
Active
   |
   |----> Completed
   |
   |----> Failed
```

## 2. Job ID

Every job receives an ID.

```js
const job = await emailQueue.add("welcome-email", {
  email: "arun@gmail.com",
  name: "Arun"
});

console.log(job.id);
```

The job ID helps us retrieve and monitor individual jobs.

## 3. Check Job Status Through an API

Added a new endpoint in `server.js`.

```js
app.get("/jobs/:id", async (req, res) => {
  try {
    const job = await emailQueue.getJob(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    const state = await job.getState();

    res.json({
      jobId: job.id,
      jobName: job.name,
      data: job.data,
      state,
      result: job.returnvalue,
      failedReason: job.failedReason
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
```

### Important methods

| Method / Property | Purpose |
|---|---|
| `queue.getJob(id)` | Retrieve a job |
| `job.getState()` | Get the current state |
| `job.returnvalue` | Get successful processor result |
| `job.failedReason` | Get failure reason |
| `job.remove()` | Remove a job |

## 4. Test Successful and Failed Jobs

Updated the worker to simulate failures.

```js
if (job.data.shouldFail) {
  throw new Error("Email delivery failed!");
}

return {
  success: true,
  email: job.data.email
};
```

### Test 1: Successful job

```json
{
  "email": "arun@gmail.com",
  "name": "Arun",
  "shouldFail": false
}
```

Expected state:

```json
{
  "state": "completed",
  "result": {
    "success": true,
    "email": "arun@gmail.com"
  }
}
```

### Test 2: Failed job

```json
{
  "email": "test@gmail.com",
  "name": "Test",
  "shouldFail": true
}
```

Expected state:

```json
{
  "state": "failed",
  "failedReason": "Email delivery failed!"
}
```

## 5. Worker Events

BullMQ provides events to monitor job processing.

```js
worker.on("completed", (job, result) => {
  console.log("Completed:", job.id);
  console.log("Result:", result);
});

worker.on("failed", (job, error) => {
  console.log("Failed:", job?.id);
  console.log("Reason:", error.message);
});
```

## 6. QueueEvents

QueueEvents monitors events across the queue rather than only one particular worker.

```js
import { QueueEvents } from "bullmq";

const queueEvents = new QueueEvents("email-queue", {
  connection: {
    host: "127.0.0.1",
    port: 6379
  }
});

queueEvents.on("completed", ({ jobId }) => {
  console.log("Job completed:", jobId);
});

queueEvents.on("failed", ({ jobId, failedReason }) => {
  console.log("Job failed:", jobId, failedReason);
});
```

### Worker Events vs QueueEvents

| Worker Events | QueueEvents |
|---|---|
| Related to a particular worker | Queue-wide events |
| Monitors worker processing | Monitors events from the queue |
| Uses worker event listeners | Uses Redis Streams internally |

### Concepts learned

- Job lifecycle
- Job ID
- Job status
- Completed and failed jobs
- Retrieving job details
- Worker events
- QueueEvents
- Monitoring background jobs through APIs

---

# Lesson 3 – Retry and Backoff

## 1. Why do we need retries?

In real-world applications, background jobs can fail due to:

- Third-party API failures.
- Email service unavailability.
- Network interruptions.
- Temporary database connection issues.
- External service timeouts.

Instead of permanently failing after the first error, BullMQ can retry a job automatically.

## 2. Attempts

The `attempts` option defines the maximum number of processing attempts, including the initial attempt.

```js
await emailQueue.add(
  "welcome-email",
  {
    email: "arun@gmail.com"
  },
  {
    attempts: 3
  }
);
```

If all three attempts fail, the job moves to the failed state.

## 3. Fixed Backoff

Fixed backoff waits for the same duration between retries.

```js
await emailQueue.add(
  "welcome-email",
  {
    email: "arun@gmail.com"
  },
  {
    attempts: 3,
    backoff: {
      type: "fixed",
      delay: 2000
    }
  }
);
```

The waiting time is 2 seconds between attempts.

## 4. Exponential Backoff

Exponential backoff increases the waiting time after each failure.

```js
await emailQueue.add(
  "welcome-email",
  {
    email: "arun@gmail.com"
  },
  {
    attempts: 4,
    backoff: {
      type: "exponential",
      delay: 1000
    }
  }
);
```

Expected retry delays:

| Retry | Delay |
|---|---|
| First retry | 1 second |
| Second retry | 2 seconds |
| Third retry | 4 seconds |

Formula:

```text
Delay = InitialDelay * 2^(attempt - 1)
```

## 5. Practical Retry Testing

This was one of our important hands-on exercises.

**Scenario:**

We intentionally made the email processing fail during the first two attempts and succeed during the third attempt.

### API configuration

```js
const job = await emailQueue.add(
  "welcome-email",
  {
    email,
    name
  },
  {
    attempts: 3,

    backoff: {
      type: "fixed",
      delay: 2000
    }
  }
);
```

### Worker implementation

```js
const worker = new Worker(
  "email-queue",

  async (job) => {

    console.log("Job ID:", job.id);

    console.log("Attempt:", job.attemptsMade + 1);

    console.log("Sending email to:", job.data.email);

    await new Promise(resolve =>
      setTimeout(resolve, 1000)
    );

    // Intentionally fail the first two attempts
    if (job.attemptsMade < 2) {

      console.log("Email service temporarily unavailable");

      throw new Error("Email service unavailable");
    }

    console.log("Email sent successfully!");

    return {
      success: true,
      email: job.data.email
    };
  },

  {
    connection: {
      host: "127.0.0.1",
      port: 6379
    }
  }
);
```

### Understanding job.attemptsMade

`job.attemptsMade` represents the number of previous failed attempts.

| Execution | attemptsMade | Condition | Result |
|---|---:|---|---|
| First | 0 | 0 < 2 | Failed |
| Second | 1 | 1 < 2 | Failed |
| Third | 2 | 2 < 2 is false | Successful |

### Expected worker output

```text
Job ID: 3
Attempt: 1
Sending email to: arun@gmail.com
Email service temporarily unavailable

Job failed: 3

Job ID: 3
Attempt: 2
Sending email to: arun@gmail.com
Email service temporarily unavailable

Job failed: 3

Job ID: 3
Attempt: 3
Sending email to: arun@gmail.com
Email sent successfully!

Job completed: 3
```

### Final verification

We verified the job through:

```http
GET http://localhost:3000/jobs/3
```

Expected state:

```json
{
  "state": "completed",
  "result": {
    "success": true,
    "email": "arun@gmail.com"
  }
}
```

## 6. Additional Retry Concepts

- If all attempts fail, the job becomes failed.
- Fixed backoff uses a constant delay.
- Exponential backoff increases the delay.
- BullMQ retries processor errors when retry attempts are configured.
- Permanent errors should be distinguished from temporary errors.
- Idempotency is important to prevent duplicate side effects during retries.

### Concepts learned

- Automatic retry
- Attempts
- Fixed backoff
- Exponential backoff
- `job.attemptsMade`
- Simulating service failures
- Verifying retry behaviour
- Job completion after retries
- Idempotency basics

---

# Lesson 4 – Delayed Jobs and Scheduled Jobs

## 1. Delayed Jobs

A delayed job executes once after a specified delay.

Example:

When a manager assigns a task, we want to send a reminder after 10 minutes.

### API implementation

```js
app.post("/schedule-reminder", async (req, res) => {
  try {
    const { employeeEmail, taskName } = req.body;

    const job = await emailQueue.add(
      "task-reminder",
      {
        employeeEmail,
        taskName
      },
      {
        delay: 10 * 60 * 1000
      }
    );

    res.status(201).json({
      message: "Reminder scheduled successfully",
      jobId: job.id,
      scheduledAfter: "10 minutes"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
```

### Important concept

```js
delay: 10 * 60 * 1000
```

BullMQ expects milliseconds.

| Duration | Milliseconds |
|---|---:|
| 1 second | 1,000 |
| 1 minute | 60,000 |
| 10 minutes | 600,000 |

### Practical testing

For faster testing, we temporarily changed:

```js
delay: 10 * 1000
```

This allowed us to test the reminder after approximately 10 seconds.

After testing, we changed it back to:

```js
delay: 10 * 60 * 1000
```

The worker receives and processes the job when the delay expires and a worker is available.

## 2. Handling Multiple Job Types in One Queue

We updated the worker to process multiple types of jobs.

```js
const worker = new Worker(
  "email-queue",

  async (job) => {

    console.log("Processing:", job.name);

    if (job.name === "welcome-email") {

      console.log("Sending welcome email:", job.data.email);

      return { success: true };
    }

    if (job.name === "task-reminder") {

      console.log("Sending task reminder to:", job.data.employeeEmail);

      console.log("Task:", job.data.taskName);

      return {
        success: true,
        message: "Task reminder sent"
      };
    }

    throw new Error(`Unknown job type: ${job.name}`);
  },

  {
    connection: {
      host: "127.0.0.1",
      port: 6379
    }
  }
);
```

### Job types

| Job Name | Responsibility |
|---|---|
| welcome-email | Send welcome email |
| task-reminder | Send task reminder |
| password-reset | Send password reset email |
| task-assigned | Notify employee |
| daily-task-reminder | Daily reminder |

One queue can handle multiple job names, provided the worker handles each job type correctly.

## 3. Scheduled / Recurring Jobs

A scheduled job generates jobs repeatedly based on a schedule.

Example:

Send daily task reminders to employees at 9 AM.

For current BullMQ, we used the Job Scheduler API:

```js
upsertJobScheduler()
```

### Scheduler implementation

File: `schedule.js`

```js
import { emailQueue } from "./queues/emailQueue.js";

async function createDailyReminder() {

  const job = await emailQueue.upsertJobScheduler(
    "daily-task-reminder",

    {
      pattern: "0 0 9 * * *",
      tz: "Asia/Kolkata"
    },

    {
      name: "daily-task-reminder",

      data: {
        message: "Check your pending tasks",
        type: "daily-reminder"
      },

      opts: {
        attempts: 3,

        backoff: {
          type: "exponential",
          delay: 1000
        }
      }
    }
  );

  console.log("Daily scheduler registered!");
  console.log("Initial job ID:", job?.id);
}

createDailyReminder()
  .catch(console.error);
```

## 4. Understanding Cron Expressions

We used a six-field cron expression:

```js
pattern: "0 0 9 * * *"
```

| Field | Value | Meaning |
|---|---|---|
| Seconds | 0 | At second zero |
| Minutes | 0 | At minute zero |
| Hours | 9 | At 9 AM |
| Day | * | Every day |
| Month | * | Every month |
| Weekday | * | Every weekday |

### Other examples

| Cron expression | Meaning |
|---|---|
| `0 * * * * *` | Every minute |
| `0 0 9 * * *` | Every day at 9 AM |
| `0 30 18 * * *` | Every day at 6:30 PM |
| `0 0 9 * * 1-5` | Weekdays at 9 AM |
| `0 0 9 1 * *` | First day of every month at 9 AM |

Timezone configuration:

```js
tz: "Asia/Kolkata"
```

This makes the cron schedule use Indian Standard Time.

## 5. Handling Scheduled Jobs in Worker

We added another condition:

```js
if (job.name === "daily-task-reminder") {

  console.log("Daily task reminder triggered!");

  console.log(job.data.message);

  // Later:
  // Fetch pending tasks from PostgreSQL.
  // Send reminder emails to employees.

  return {
    success: true,
    message: "Daily reminders processed"
  };
}
```

## 6. Register the Scheduler

We added this script:

```json
{
  "scripts": {
    "dev": "nodemon server.js",
    "worker": "nodemon worker.js",
    "schedule": "node schedule.js"
  }
}
```

Register the scheduler:

```bash
npm run schedule
```

Start the worker:

```bash
npm run worker
```

The scheduler configuration is stored in Redis.

We do not need to execute the scheduler registration script every day.

Registering it again with the same scheduler ID updates the existing


# Lesson 5 – Concurrency and Multiple Workers

Concurrency is about dealing with lots of things at once. Parallelism is about doing lots of things at once

## 1. What is Concurrency?

Concurrency means allowing a worker to process multiple jobs simultaneously.

Previously, our worker processed jobs one by one.

For example, if five email jobs arrive and each takes three seconds:

- Concurrency 1: Jobs are processed sequentially.
- Concurrency 3: Up to three jobs are processed simultaneously.

## 2. Configure Worker Concurrency

```js
const worker = new Worker(
  "email-queue",

  async (job) => {

    console.log("Started:", job.id);

    await new Promise(resolve =>
      setTimeout(resolve, 3000)
    );

    console.log("Completed:", job.id);

    return {
      success: true
    };
  },

  {
    connection: {
      host: "127.0.0.1",
      port: 6379
    },

    concurrency: 3
  }
);
```

The `concurrency: 3` option allows one worker to process up to three jobs concurrently.

## 3. Add Multiple Jobs Using addBulk()

We created a new API endpoint `/add-bulk-emails` to add five email jobs.

```js
app.post("/add-bulk-emails", async (req, res) => {
  try {
    const jobs = await emailQueue.addBulk([
      {
        name: "welcome-email",
        data: { email: "arun@gmail.com" }
      },
      {
        name: "welcome-email",
        data: { email: "ravi@gmail.com" }
      },
      {
        name: "welcome-email",
        data: { email: "kumar@gmail.com" }
      },
      {
        name: "welcome-email",
        data: { email: "priya@gmail.com" }
      },
      {
        name: "welcome-email",
        data: { email: "john@gmail.com" }
      }
    ]);

    res.status(201).json({
      message: "Five jobs added successfully",
      jobIds: jobs.map(job => job.id)
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
```

### Understanding addBulk()

- `queue.add()` adds one job.
- `queue.addBulk()` adds multiple jobs to a queue in one operation.
- Each job contains its own name and data.

## 4. Practical Test – Concurrency 3

We added five jobs, each taking three seconds to process.

Worker configuration:

```js
concurrency: 3
```

Expected behaviour:

```text
Started: 1
Started: 2
Started: 3

Completed: 1
Completed: 2
Completed: 3

Started: 4
Started: 5

Completed: 4
Completed: 5
```

The first three jobs start concurrently. The remaining two start when worker capacity becomes available.

## 5. Practical Test – Concurrency 1

Changed the worker configuration:

```js
concurrency: 1
```

Expected behaviour:

```text
Started: 1
Completed: 1

Started: 2
Completed: 2

Started: 3
Completed: 3

Started: 4
Completed: 4

Started: 5
Completed: 5
```

### Performance comparison

Assuming five jobs, each taking three seconds:

| Concurrency | Approximate processing time |
|---|---:|
| 1 | 15 seconds |
| 3 | 6 seconds |

This demonstrates how concurrency improves throughput for asynchronous operations.

## 6. Multiple Worker Processes

Concurrency and multiple workers are different concepts.

- Concurrency controls how many jobs one worker can process simultaneously.
- Multiple workers means running multiple independent worker instances connected to the same queue.

Example architecture:

```text
              Express API
                   |
                   v
              Email Queue
                   |
                 Redis
                /     \
               /       \
          Worker 1   Worker 2
          Concurrency 2
          Concurrency 2
```

Maximum concurrent jobs in this example: 4.

## 7. Configure Worker Process ID

We updated `worker.js` to identify different worker processes.

```js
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
    connection: {
      host: "127.0.0.1",
      port: 6379
    },

    concurrency
  }
);

console.log(
  `Worker process ${process.pid} started with concurrency ${concurrency}`
);
```

`process.pid` identifies the operating system process running the worker.

## 8. Practical Test – Multiple Workers

We performed the following experiment:

1. Started the Express API.
2. Started Worker 1 in one terminal.
3. Started Worker 2 in another terminal.
4. Both workers connected to the same Redis queue.
5. Added ten jobs through the bulk API.
6. Observed jobs being distributed between both workers.

Each worker had concurrency 2.

Total maximum concurrency:

```text
2 workers × 2 concurrency = 4 jobs
```

Jobs are distributed by BullMQ. We do not manually assign them to workers.

## 9. Concurrency vs Multiple Workers

| Feature | Concurrency | Multiple Workers |
|---|---|---|
| Meaning | Multiple jobs per worker | Multiple worker instances |
| Configuration | concurrency option | Separate worker processes |
| Execution | Within one process | Across separate processes |
| Scaling | Increase concurrency | Add more workers |

Example:

```text
Worker 1: concurrency 3
Worker 2: concurrency 3
Worker 3: concurrency 3

Total maximum concurrency = 9
```

## 10. Production Considerations

### I/O-intensive tasks

Concurrency is useful for:

- Email sending
- HTTP requests
- Database operations
- External API integrations
- File uploads

### CPU-intensive tasks

Increasing concurrency in a single Node.js process does not automatically provide true CPU parallelism.

For CPU-intensive processing, consider sandboxed processors or separate worker processes.

### External API rate limits

Too many concurrent requests can overwhelm third-party services.

Use BullMQ rate limiting to control request throughput.

### Resource management

More workers consume additional memory, Redis connections and database connections.

Scale workers according to workload and available resources.

---

### Concepts Learned

- Concurrency
- Worker concurrency configuration
- `queue.addBulk()`
- Processing multiple jobs simultaneously
- Performance comparison between concurrency 1 and 3
- Multiple worker processes
- `process.pid`
- Distributed job processing
- Worker scaling
- I/O-intensive vs CPU-intensive workloads
- Production resource considerations

# Lesson 6 – Rate Limiting in BullMQ

## 1. What is Rate Limiting?

Rate limiting controls how many jobs can be processed within a specified time period.

Real-world examples:

- Email provider allows 10 emails per second.
- Payment gateway allows 5 requests per second.
- Third-party API allows 100 requests per minute.
- SMS provider limits message delivery requests.

Rate limiting prevents our application from overwhelming external services.

## 2. Concurrency vs Rate Limiting

| Concurrency | Rate Limiting |
|---|---|
| Controls simultaneous jobs | Controls jobs per time period |
| Example: 5 jobs at once | Example: 10 jobs per second |
| Focuses on parallel processing | Focuses on processing rate |

Both can be configured together.

## 3. Rate Limiter Configuration

BullMQ provides the `limiter` option in Worker configuration.

```js
{
  concurrency: 5,

  limiter: {
    max: 10,
    duration: 1000
  }
}
```

### Properties

| Property | Description |
|---|---|
| `max` | Maximum number of jobs allowed |
| `duration` | Time window in milliseconds |

Examples:

| Configuration | Meaning |
|---|---|
| `max: 5, duration: 1000` | 5 jobs per second |
| `max: 10, duration: 5000` | 10 jobs per 5 seconds |
| `max: 100, duration: 60000` | 100 jobs per minute |

## 4. Practical Implementation

### Create a separate queue

File: `queues/rateLimitQueue.js`

```js
import { Queue } from "bullmq";

export const rateLimitQueue = new Queue(
  "rate-limit-queue",
  {
    connection: {
      host: "127.0.0.1",
      port: 6379
    }
  }
);
```

We created a separate queue to avoid interfering with our existing email queue and scheduled jobs.

### Create a bulk job API

In `server.js`:

```js
import { rateLimitQueue } from "./queues/rateLimitQueue.js";

app.post("/add-rate-limit-jobs", async (req, res) => {
  try {

    const jobs = await rateLimitQueue.addBulk([
      {
        name: "send-email",
        data: { email: "arun@gmail.com" }
      },
      {
        name: "send-email",
        data: { email: "ravi@gmail.com" }
      },
      {
        name: "send-email",
        data: { email: "kumar@gmail.com" }
      },
      {
        name: "send-email",
        data: { email: "priya@gmail.com" }
      },
      {
        name: "send-email",
        data: { email: "john@gmail.com" }
      }
    ]);

    res.status(201).json({
      message: "Five jobs added",
      jobIds: jobs.map(job => job.id)
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
```

### Create the rate limit worker

File: `rateLimitWorker.js`

```js
import { Worker } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "rate-limit-queue",

  async (job) => {

    console.log(
      `Started: ${job.id} - ${job.data.email}`,
      new Date().toLocaleTimeString()
    );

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
    connection: {
      host: "127.0.0.1",
      port: 6379
    },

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
```

### Configure package.json

```json
{
  "scripts": {
    "dev": "nodemon server.js",
    "worker": "nodemon worker.js",
    "schedule": "node schedule.js",
    "rate-worker": "nodemon rateLimitWorker.js"
  }
}
```

## 5. Practical Test – Five Jobs with Rate Limiting

Configuration:

```js
concurrency: 5,

limiter: {
  max: 2,
  duration: 5000
}
```

We added five jobs through:

```http
POST /add-rate-limit-jobs
```

Expected behaviour:

```text
Started: 1
Started: 2

Completed: 1
Completed: 2

// Wait for rate limit window

Started: 3
Started: 4

Completed: 3
Completed: 4

// Wait for rate limit window

Started: 5
Completed: 5
```

BullMQ allows only two jobs to be processed within the configured five-second window.

The remaining jobs stay waiting until processing is allowed again.

## 6. Practical Test – Multiple Workers with Rate Limiting

We combined Lesson 5 (Multiple Workers) with Lesson 6 (Rate Limiting).

Configuration:

```js
concurrency: 5,

limiter: {
  max: 2,
  duration: 5000
}
```

We started two worker processes:

```bash
npm run rate-worker
```

We executed this command in two separate terminals.

Both workers connected to the same Redis queue.

Then we added ten jobs by calling the bulk API twice.

### Expected behaviour

- Both workers consume jobs from the same queue.
- Jobs are distributed between workers.
- The combined processing rate remains limited to two jobs per five-second window.
- The limit is not independently applied to each worker.

This demonstrates distributed rate limiting using Redis.

## 7. Manual Rate Limiting – HTTP 429

An external API can return:

```http
429 Too Many Requests
```

BullMQ supports manually rate-limiting a queue when an external service asks us to slow down.

Example:

```js
const worker = new Worker(
  "email-queue",

  async (job) => {

    const response = await fetch(
      "https://example.com/api/send-email",
      {
        method: "POST"
      }
    );

    if (response.status === 429) {

      await worker.rateLimit(10000);

      throw Worker.RateLimitError();
    }

    if (!response.ok) {
      throw new Error("Email API failed");
    }

    return {
      success: true
    };
  },

  {
    connection: {
      host: "127.0.0.1",
      port: 6379
    },

    limiter: {
      max: 1,
      duration: 1000
    }
  }
);
```

### Important methods

| Method | Purpose |
|---|---|
| `worker.rateLimit(ms)` | Manually rate-limit the queue |
| `Worker.RateLimitError()` | Return the current job to waiting because of rate limiting |

The configured limiter must be present when using this manual rate-limit mechanism.

## 8. Production Considerations

- Configure rate limits according to external API restrictions.
- Remember that worker rate limiting is shared across workers for the same queue.
- Use HTTP 429 handling when external services reject requests due to rate limits.
- Respect the external API's `Retry-After` header when provided.
- Monitor job waiting time and processing throughput.
- Avoid setting limits higher than the external provider allows.

### Important Version Note

Older BullMQ examples may show `groupKey` for per-customer rate limiting.

Group-key rate limiting was removed from BullMQ 3 onwards.

Do not blindly copy older examples.

## 9. Concepts Learned

- Rate limiting
- `limiter.max`
- `limiter.duration`
- Concurrency vs Rate Limiting
- Rate limiting with multiple workers
- Global queue rate limiting
- HTTP 429 Too Many Requests
- Manual rate limiting
- `worker.rateLimit()`
- `Worker.RateLimitError()`
- Controlling external API request rates

Suppose you have 3 workers, each with concurrency 5, and the queue has a rate limit of 10 jobs per second. How many jobs can be processed within one second across the entire queue?

10 jobs per second across the entire queue.

Here's why:

- 3 workers × concurrency 5 = maximum 15 jobs running simultaneously.
- Queue rate limit = 10 jobs/second = maximum 10 jobs can be started per second across all 3 workers combined.

So, the rate limiter controls the job-start rate, while concurrency controls how many jobs can run at the same time.

Remember:

- Concurrency capacity: 15 simultaneous jobs.
- Rate limit: 10 jobs per second.
- Actual processing: limited by both settings and how long jobs take.

The answer is 10 jobs per second, not 30 or 15.

## Lesson 7 – Job Priorities in BullMQ

### 1. What is Job Priority?

Job priority allows BullMQ to process important jobs before less important jobs.

Example use cases:
- Password reset emails – High priority.
- Welcome emails – Medium priority.
- Promotional emails – Low priority.

**Important rule:** In BullMQ, a lower numeric priority value means a higher priority.

| Priority | Meaning |
|---:|---|
| 1 | Highest priority |
| 2 | Very high priority |
| 5 | Medium priority |
| 10 | Lower priority |
| 0 or omitted | No explicit priority; processed before prioritized jobs |

Priority values range from 1 to 2,097,151.

### 2. Queue Configuration

Created a separate queue to practise priority handling.

File: `queues/priorityQueue.js`

```js
import { Queue } from "bullmq";

export const priorityQueue = new Queue("priority-queue", {
  connection: queueRedisConnection,
});
```

### 3. Producer – Adding Priority Jobs

Added a new endpoint in `server.js`.

Endpoint: `POST /add-priority-jobs`

```js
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
```

**Learning:** Each job can have its own priority using `opts.priority`.

### 4. Worker – Processing Priority Jobs

Created `priorityWorker.js`.

```js
import { Worker } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "priority-queue",
  async (job) => {
    console.log(
      `Processing: ${job.data.type} | Email: ${job.data.email} | Priority: ${job.opts.priority}`
    );

    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(`Completed: ${job.data.type}`);

    return { success: true };
  },
  {
    {
    connection: queueRedisConnection,
  },
    concurrency: 1,
  }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

console.log("Priority worker started...");
```

**Why concurrency is 1?**

Used concurrency 1 to observe the processing order clearly. Multiple concurrently executing jobs can make completion order different from start order.

### 5. NPM Script

Added this script to `package.json`:

```json
"priority-worker": "nodemon priorityWorker.js"
```

### 6. Practical Testing

Started the API:

```bash
npm run dev
```

Started the priority worker in another terminal:

```bash
npm run priority-worker
```

Postman request:

```http
POST http://localhost:3000/add-priority-jobs
```

No request body required.

### 7. Expected Processing Order

Although jobs were inserted in this order:

1. Normal – Priority 10
2. Welcome – Priority 5
3. Password Reset – Priority 1
4. Promotion – Priority 10
5. Important – Priority 3

BullMQ processed them in this order:

1. Password Reset – Priority 1
2. Important – Priority 3
3. Welcome – Priority 5
4. Normal – Priority 10
5. Promotion – Priority 10

**Important observation:** Jobs with equal priority are processed in FIFO order.

### 8. Important Concepts Learned

- Lower numeric priority means higher priority.
- Priority determines which waiting job is selected next.
- Priority does not interrupt an already running job.
- Jobs with equal priority follow FIFO ordering.
- Concurrency 1 makes priority execution order easier to observe.
- Priority is useful for critical jobs such as password resets, payment notifications, and urgent alerts.

### 9. Interview Question

**Question:** Suppose three jobs are added in this order:

| Job | Priority |
|---|---:|
| Job A | 5 |
| Job B | 1 |
| Job C | 3 |

**Answer:** Job B → Job C → Job A.

Reason: BullMQ processes the lowest numeric priority first.

---

**Lesson 7 Status: Completed**

Learned and implemented job prioritization using BullMQ with a separate Queue, Producer, and Worker. Verified priority ordering and FIFO behaviour using Postman and worker logs.

## Lesson 8 – Job Dependencies and FlowProducer in BullMQ

### 1. What is Job Dependency?

Job dependencies allow us to execute jobs in a specific order.

Sometimes, one job depends on another job's successful completion.

**Real-world example – Order Processing**

When a customer places an order:

1. Validate payment.
2. Check product inventory.
3. Complete the order after both tasks finish.

We should not complete the order until the required child jobs have completed successfully.

### 2. What is FlowProducer?

BullMQ provides `FlowProducer` to create parent-child job relationships.

- **Parent job:** Waits for its child jobs to complete.
- **Child jobs:** Execute first.
- **Parent execution:** Becomes eligible only after all its child dependencies complete successfully.

Example:

```text
              Parent Job
             Complete Order
                   |
          -------------------
          |                 |
      Child Job 1       Child Job 2
    Validate Payment   Check Inventory
```

Both child jobs can execute in parallel. The parent waits for both.

### 3. Create a Separate Queue

Created `queues/orderQueue.js`.

```js
import { Queue } from "bullmq";

export const orderQueue = new Queue("order-queue", {
  connection: queueRedisConnection,
});
```

### 4. Configure FlowProducer

In `server.js`, imported:

```js
import { FlowProducer } from "bullmq";
import { orderQueue } from "./queues/orderQueue.js";
```

Created a FlowProducer instance:

```js
const flowProducer = new FlowProducer({
  connection: queueRedisConnection,
});
```

### 5. Producer – Create an Order Flow

Added the `POST /create-order` endpoint.

```js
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
```

**Important properties:**

| Property | Purpose |
|---|---|
| `name` | Job name |
| `queueName` | Queue where the job is added |
| `data` | Job payload |
| `children` | Child jobs that must complete first |

The `children` array defines the dependency relationship.

### 6. Worker – Process Parent and Child Jobs

Created `orderWorker.js`.

```js
import { Worker } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "order-queue",
  async (job) => {
    console.log(`Started: ${job.name}`);

    if (job.name === "validate-payment") {
      await new Promise((resolve) => setTimeout(resolve, 3000));

      console.log("Payment validated!");

      return {
        paymentStatus: "success",
        amount: job.data.amount,
      };
    }

    if (job.name === "check-inventory") {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Inventory available!");

      return {
        inventoryStatus: "available",
        product: job.data.product,
      };
    }

    if (job.name === "complete-order") {
      const childrenResults = await job.getChildrenValues();

      console.log("All child jobs completed!");
      console.log("Children results:", childrenResults);

      console.log(
        `Order ${job.data.orderId} completed for ${job.data.customer}`
      );

      return {
        orderStatus: "completed",
        orderId: job.data.orderId,
      };
    }
  },
  {
    {
    connection: queueRedisConnection,
  },
    concurrency: 2,
  }
);

worker.on("completed", (job) => {
  console.log(`Completed job: ${job.name}`);
});

worker.on("failed", (job, error) => {
  console.log(`Failed job: ${job?.name}`, error.message);
});

console.log("Order worker started...");
```

### 7. Understanding getChildrenValues()

Used this method inside the parent processor:

```js
const childrenResults = await job.getChildrenValues();
```

This retrieves the return values of the completed child jobs.

Payment child result:

```js
{
  paymentStatus: "success",
  amount: 2500
}
```

Inventory child result:

```js
{
  inventoryStatus: "available",
  product: "Laptop"
}
```

The parent receives both results and can use them in its processing logic.

**Important:** The returned object uses BullMQ child-job keys, with each key identifying its corresponding child job.

### 8. NPM Script

Added this script to `package.json`:

```json
"order-worker": "nodemon orderWorker.js"
```

### 9. Practical Testing

Started the API:

```bash
npm run dev
```

Started the order worker in another terminal:

```bash
npm run order-worker
```

Postman request:

```http
POST http://localhost:3000/create-order
```

No request body required.

Example API response:

```json
{
  "message": "Order flow created successfully",
  "parentJobId": "generated-job-id",
  "parentState": "waiting-children"
}
```

The actual job ID is generated by BullMQ.

### 10. Actual Terminal Output

Successfully executed the order flow.

```text
Order worker started...

Started: validate-payment
Started: check-inventory

Inventory available!
Completed job: check-inventory

Payment validated!
Completed job: validate-payment

Started: complete-order

All child jobs completed!

Children results: {
  'bull:order-queue:...': {
    inventoryStatus: 'available',
    product: 'Laptop'
  },
  'bull:order-queue:...': {
    paymentStatus: 'success',
    amount: 2500
  }
}

Order 101 completed for Arun
Completed job: complete-order
```

### 11. Understanding the Execution Order

| Step | Job | Status |
|---|---|---|
| 1 | Validate payment | Started |
| 2 | Check inventory | Started |
| 3 | Check inventory | Completed |
| 4 | Validate payment | Completed |
| 5 | Complete order | Started |
| 6 | Complete order | Completed |

**Observation:**

- Both child jobs started together.
- Inventory completed first because it had a shorter simulated processing delay.
- Payment completed next.
- The parent started only after both children completed.

### 12. Understanding waiting-children

BullMQ has a job state called `waiting-children`.

This state means the parent job is waiting for its dependencies to finish.

Example:

| Job | State |
|---|---|
| Payment validation | Completed |
| Inventory check | Completed |
| Shipping validation | Active |
| Parent order job | Waiting for children |

The parent cannot start while shipping validation is still running.

### 13. Check Parent Job Status

Added an endpoint in `server.js`:

```js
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
```

Test using the parent job ID returned by `/create-order`:

```http
GET http://localhost:3000/order-status/YOUR_PARENT_JOB_ID
```

This allows us to inspect the parent job's state and final result.

### 14. Important Concepts Learned

- Job dependencies establish execution relationships.
- `FlowProducer` creates parent-child job flows.
- Child jobs can execute in parallel.
- Parent jobs wait for all their dependencies.
- `job.getChildrenValues()` retrieves child return values.
- `waiting-children` means the parent is waiting for dependencies.
- FlowProducer supports jobs across different queues as well.

### 15. Interview Questions

**Q1. What is FlowProducer in BullMQ?**

FlowProducer creates flows of related jobs using parent-child relationships.

**Q2. When does a parent job execute?**

After all its child dependencies have completed successfully.

**Q3. Can child jobs execute in parallel?**

Yes. Their execution depends on worker availability and concurrency configuration.

**Q4. What is `waiting-children`?**

It is the state of a parent job waiting for its child dependencies.

**Q5. How do you retrieve child job results?**

Using:

```js
const results = await job.getChildrenValues();
```

**Q6. What happens if one child job fails?**

The parent remains blocked while that dependency is unresolved. Its behaviour depends on the child job's retry and failure-handling configuration. BullMQ also supports removing failed dependencies from a flow using its dependency-management APIs.

---

**Lesson 8 Status: Completed**

Successfully implemented an order-processing workflow using BullMQ FlowProducer, parent-child job dependencies, parallel child processing, child result retrieval, and parent job status monitoring. Verified the complete flow through terminal output and Postman.

## Lesson 9 – Failed Jobs and Advanced Error Handling in BullMQ

### 1. Understanding Job Failures

In real-world applications, jobs can fail due to:

- External API failures.
- Network timeouts.
- Database connection failures.
- Invalid input data.
- Worker crashes.
- Third-party service unavailability.

We learned how to handle recoverable and unrecoverable errors.

### 2. Recoverable vs Unrecoverable Errors

**Recoverable errors**

Temporary failures that might succeed when retried.

Examples:
- Email service temporarily unavailable.
- Network timeout.
- Temporary database connection failure.

BullMQ can retry these jobs using `attempts` and `backoff`.

**Unrecoverable errors**

Permanent failures that should not be retried automatically.

Examples:
- Invalid email address.
- Missing required data.
- Unsupported job type.

BullMQ provides `UnrecoverableError` to fail a job immediately.

| Error type | Behaviour |
|---|---|
| Normal `Error` | Follows configured retry attempts |
| `UnrecoverableError` | Fails immediately without normal automatic retries |

### 3. Create a Separate Queue

Created `queues/errorQueue.js`.

```js
import { Queue } from "bullmq";

export const errorQueue = new Queue("error-queue", {
  connection: queueRedisConnection,
});
```

### 4. Producer – Add Error Handling Test Jobs

Imported the queue in `server.js`:

```js
import { errorQueue } from "./queues/errorQueue.js";
```

Created the `POST /test-error-handling` endpoint.

```js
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
```

Two jobs were created:

| Job | Expected behaviour |
|---|---|
| arun@gmail.com | Fail twice and succeed on the third attempt |
| invalid-email | Fail immediately without automatic retries |

`removeOnFail: false` keeps failed jobs available for inspection.

### 5. Worker – Recoverable and Unrecoverable Errors

Created `errorWorker.js`.

```js
import { Worker, UnrecoverableError } from "bullmq";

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
    {
    connection: queueRedisConnection,
  },
    concurrency: 1,
  }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

console.log("Error handling worker started...");
```

### 6. NPM Script

Added the following script to `package.json`:

```json
"error-worker": "nodemon errorWorker.js"
```

### 7. Practical Test – Automatic Retry

Started the API:

```bash
npm run dev
```

Started the worker:

```bash
npm run error-worker
```

Postman request:

```http
POST http://localhost:3000/test-error-handling
```

No request body required.

**Expected execution:**

| Execution | Email | Attempt | Result |
|---|---|---:|---|
| 1 | arun@gmail.com | 1 | Failed |
| 2 | arun@gmail.com | 2 | Failed |
| 3 | arun@gmail.com | 3 | Completed |
| 4 | invalid-email | 1 | Failed immediately |

The exact order of the two jobs and their retries can vary.

**Actual behaviour verified:**

- Arun's job failed twice and succeeded on the third attempt.
- Invalid email failed immediately.
- Invalid email did not consume the remaining retry attempts.

### 8. Understanding UnrecoverableError

Configured:

```js
{
  attempts: 5,
  backoff: {
    type: "fixed",
    delay: 3000,
  },
}
```

But the worker throws:

```js
throw new UnrecoverableError("Invalid email");
```

Even though five attempts were configured, the job is attempted only once automatically.

**Important:** UnrecoverableError prevents automatic retries. It does not permanently prevent a developer from manually retrying the job later.

### 9. Inspect Failed Jobs Through API

Created the `GET /error-job/:id` endpoint.

```js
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
```

Tested using:

```http
GET http://localhost:3000/error-job/JOB_ID
```

Important job properties:

| Property | Purpose |
|---|---|
| `job.getState()` | Retrieves current job state |
| `job.attemptsMade` | Number of failed attempts |
| `job.failedReason` | Reason for the last failure |
| `job.stacktrace` | Error stack information |
| `job.returnvalue` | Successful processing result |

### 10. Manual Retry of Failed Jobs

Learned how to manually retry a failed job using:

```js
await job.retry();
```

Unlike automatic retries, manual retry is triggered by the developer.

**Automatic vs Manual Retry**

| Automatic retry | Manual retry |
|---|---|
| BullMQ triggers automatically | Developer triggers manually |
| Uses `attempts` and `backoff` | Uses `job.retry()` |
| Handles temporary failures | Useful after fixing the underlying problem |

### 11. Update Job Data Before Manual Retry

Created the `POST /retry-error-job/:id` endpoint.

```js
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

    await job.updateData({
      ...job.data,
      email: "corrected@gmail.com",
    });

    await job.retry();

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
```

Postman request:

```http
POST http://localhost:3000/retry-error-job/JOB_ID
```

**Practical steps:**

1. Created a failed job using invalid email data.
2. Retrieved the failed job using its existing ID.
3. Updated its email using `job.updateData()`.
4. Called `job.retry()`.
5. Worker processed the same job again.
6. Job completed successfully.

### 12. Important Experiment – Manual Retry After Exhausting Attempts

This was one of the important experiments performed.

Initially configured:

```js
attempts: 3
```

Intentionally failed the job three times.

Then manually retried the same failed job after correcting its email.

**Actual terminal output:**

```text
Error handling worker started...

Processing: corrected@gmail.com
Attempt: 4
Email sent successfully!
Job 3 completed
```

**Why did attemptsMade become 4?**

Because `job.retry()` does not reset `attemptsMade` by default.

| Execution | attemptsMade before processing | Result |
|---|---:|---|
| First attempt | 0 | Failed |
| Second attempt | 1 | Failed |
| Third attempt | 2 | Failed |
| Manual retry | 3 | Completed |

The `attempts: 3` configuration controls automatic retry attempts. A manually retried job can be processed again after those attempts are exhausted.

### 13. Reset Retry Counters During Manual Retry

Learned that BullMQ supports retry options to reset attempt counters.

Reset `attemptsMade`:

```js
await job.retry("failed", {
  resetAttemptsMade: true,
});
```

Reset both counters:

```js
await job.retry("failed", {
  resetAttemptsMade: true,
  resetAttemptsStarted: true,
});
```

| Option | Purpose |
|---|---|
| `resetAttemptsMade` | Resets the failed-attempt counter |
| `resetAttemptsStarted` | Resets the processing-start counter |

These options are supported in newer BullMQ versions. Check the installed version before using them.

```bash
npm list bullmq
```

The `resetAttemptsMade` experiment helps start a fresh retry cycle with `attemptsMade` at zero.

# add-on

await job.retry("failed", {
  resetAttemptsMade: true,
});

- job.retry() – Manually retries an existing job.
- "failed" – Tells BullMQ that the job must currently be in the failed state.
- resetAttemptsMade: true – Resets the job's previous failure-attempt count to 0.
- job.retry("completed") – Reprocesses an existing completed job.
- job.retry() – Defaults to retrying a failed job.

Main takeaway: Manual retry allows you to reprocess an existing failed or completed job without creating a new job.

### 14. FlowProducer – Handling Failed Child Jobs

Revisited the order-processing workflow from Lesson 8.

The flow contained:

```text
              Parent Job
             Complete Order
                   |
          -------------------
          |                 |
      Child Job 1       Child Job 2
    Validate Payment   Check Inventory
```

Tested what happens when one child job fails while another child succeeds.

### 15. failParentOnFailure

Updated the payment child configuration:

```js
{
  name: "validate-payment",
  queueName: "order-queue",
  data: {
    orderId: 101,
    amount: 2500,
  },
  opts: {
    attempts: 2,
    backoff: {
      type: "fixed",
      delay: 2000,
    },
    failParentOnFailure: true,
  },
}
```

Intentionally failed the payment job:

```js
if (job.name === "validate-payment") {
  console.log("Validating payment...");

  await new Promise((resolve) => setTimeout(resolve, 1000));

  throw new Error("Payment gateway unavailable");
}
```

Inventory processing was kept successful.

**Expected behaviour:**

- Payment validation fails after its configured attempts.
- Inventory check completes successfully.
- Parent job is marked failed because `failParentOnFailure: true`.
- Parent processor does not execute normally.

Verified the parent status using:

```http
GET http://localhost:3000/order-status/PARENT_JOB_ID
```

Expected state:

```json
{
  "jobName": "complete-order",
  "state": "failed"
}
```

### 16. ignoreDependencyOnFailure

Also learned another important option:

```js
ignoreDependencyOnFailure: true
```

This option tells BullMQ to allow the parent to proceed without waiting for that failed dependency to succeed.

**Practical behaviour verified:**

- Payment child failed.
- Inventory child completed.
- The failed payment dependency was ignored.
- Parent was allowed to execute after the remaining dependencies completed.

### 17. Comparison of FlowProducer Failure Options

| Configuration | Behaviour |
|---|---|
| Default | Parent remains waiting while a failed dependency is unresolved |
| `failParentOnFailure: true` | Parent is also failed |
| `ignoreDependencyOnFailure: true` | Failed dependency can be ignored, allowing parent to proceed once the other dependencies resolve |

These options should be chosen based on business requirements. For example, payment validation should normally be mandatory, while an optional notification or analytics task may be safe to ignore.

### 18. Important Concepts Learned

- Recoverable vs unrecoverable errors.
- Automatic retries using `attempts` and `backoff`.
- Permanent failures using `UnrecoverableError`.
- Failed job inspection using `getJob()` and `getState()`.
- Understanding `failedReason` and `stacktrace`.
- Manual retry using `job.retry()`.
- Updating job data using `job.updateData()`.
- Understanding `attemptsMade` after manual retry.
- Resetting retry counters with `resetAttemptsMade` and `resetAttemptsStarted`.
- Handling failed child jobs inside FlowProducer.
- Using `failParentOnFailure`.
- Using `ignoreDependencyOnFailure`.
- Monitoring parent job states through Express API and Postman.

---

**Lesson 9 Status: Completed**

Successfully implemented and tested advanced BullMQ error handling, automatic retries, unrecoverable errors, manual failed-job recovery, retry-counter management, and parent-child failure handling using FlowProducer.

# Read this if you have doubt on lesson 10 

removeOnComplete: 100 Means:
- Keep up to the latest 100 completed jobs in Redis.
- Remove older completed jobs when the retention limit is exceeded.
- Failed, waiting, active, and delayed jobs are not affected.

removeOnFail: 100 Means:
- Keep up to the latest 100 failed jobs in Redis.
- Remove older failed jobs when the retention limit is exceeded.
- Completed, waiting, active, and delayed jobs are not affected.

Both age and count act as two retention limits, and a completed job can become eligible for removal through either condition.

removeOnComplete: {
  age: 3600,
  count: 100
}

Means:
- age: 3600 → Retain jobs for up to 1 hour.
- count: 100 → Retain up to 100 completed jobs.

Let's understand both scenarios

Scenario 1: Count limit is exceeded

Suppose 200 jobs complete within 10 minutes.
- BullMQ retains up to 100 completed jobs.
- Older completed jobs become eligible for removal to satisfy the count limit.
- The latest 100 are retained.

Scenario 2: Age limit is exceeded

Suppose only 5 jobs complete during the last hour.
- After 1 hour, those jobs become eligible for removal.
- When another job completes and triggers cleanup, expired jobs can be removed.

One important correction
You said:
From the time each job is retained, it checks whether 3600 seconds have passed.

Conceptually, yes. But BullMQ does not continuously check every job with a background timer.

Cleanup is lazy: it is evaluated when another job completes.

Remember: count controls how many jobs to retain; age controls how old they can be. Both apply to completed jobs, not all queue jobs.

### 1. Queue-based configuration

Set `removeOnComplete` inside `defaultJobOptions`.

```
const emailQueue = new Queue("email-queue", {
  connection,
  defaultJobOptions: {
    removeOnComplete: 100,
  },
});
```

This applies to all jobs added to this queue by default.

### 2. Job-based configuration

Set it inside `queue.add()`.

```
await emailQueue.add(
  "welcome-email",
  { email: "user@gmail.com" },
  {
    removeOnComplete: true,
  }
);
```

This particular job is removed immediately after successful completion.

### 3. What does `removeOnComplete: 2` mean?

```
await emailQueue.add(
  "welcome-email",
  { email: "user@gmail.com" },
  {
    removeOnComplete: 2,
  }
);
```

It means retain up to 2 completed jobs in the queue's completed-job history.

For example, suppose three jobs complete, and all three have `removeOnComplete: 2`.

| Job   | Result   |
| ----- | -------- |
| Job 1 | Removed  |
| Job 2 | Retained |
| Job 3 | Retained |

The oldest completed job becomes eligible for removal to satisfy the count limit.

Important difference:

- `true` → Remove this job immediately after completion.
- `2` → Retain up to 2 completed jobs, removing older completed jobs when cleanup is triggered.

`2` is not a per-job limit or a job-name limit. It controls the completed-job history of the queue when that policy is applied.

## Lesson 10 – Job Cleanup and Queue Management in BullMQ

### 1. Understanding Job Retention

BullMQ stores job information in Redis. When applications process thousands of jobs, completed and failed job records can accumulate.

Job retention helps manage Redis storage by deciding how long completed and failed jobs should remain available.

We learned two important options:

- `removeOnComplete`
- `removeOnFail`

### 2. Automatic Job Removal

**Remove jobs immediately:**

```js
{
  removeOnComplete: true,
  removeOnFail: true
}
```

**Keep only the latest 100 completed jobs and 500 failed jobs:**

```js
{
  removeOnComplete: 100,
  removeOnFail: 500
}
```

**Retain jobs based on age and count:**

```js
{
  removeOnComplete: {
    age: 3600,
    count: 1000
  },
  removeOnFail: {
    age: 86400,
    count: 5000
  }
}
```

Age is configured in seconds.

Important:
- `true` removes the job immediately.
- `false` keeps the job.
- A number specifies the maximum number of retained jobs.
- `{ age, count }` specifies age and count-based retention.
- Age/count cleanup is lazy. BullMQ evaluates retention when another job reaches the corresponding final state, not through a background timer.

### 3. Create a Separate Queue

Created `queues/cleanupQueue.js`.

```js
import { Queue } from "bullmq";

export const cleanupQueue = new Queue("cleanup-queue", {
  connection: queueRedisConnection,
});
```

### 4. Producer – Add Cleanup Test Jobs

Imported the queue in `server.js`:

```js
import { cleanupQueue } from "./queues/cleanupQueue.js";
```

Created `POST /add-cleanup-jobs`.

```js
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
```

Five jobs were added to test different retention configurations.

### 5. Worker – Process Cleanup Jobs

Created `workers/cleanupWorker.js`.

```js
import { Worker } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

const worker = new Worker(
  "cleanup-queue",
  async (job) => {
    console.log(`Processing: ${job.name}`);
    console.log(`Email: ${job.data.email}`);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (job.data.shouldFail) {
      throw new Error("Simulated email failure");
    }

    console.log(`Completed: ${job.name}`);

    return {
      success: true,
      email: job.data.email,
    };
  },
  {
    {
    connection: queueRedisConnection,
  },
    concurrency: 1,
  }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

console.log("Cleanup worker started...");
```

Added this npm script:

```json
"cleanup-worker": "nodemon workers/cleanupWorker.js"
```

### 6. Practical Test – Automatic Job Retention

Started the API:

```bash
npm run dev
```

Started the worker:

```bash
npm run cleanup-worker
```

Postman request:

```http
POST http://localhost:3000/add-cleanup-jobs
```

**Expected behaviour:**

| Job | Configuration | Expected result |
|---|---|---|
| auto-remove | `removeOnComplete: true` | Removed immediately after completion |
| keep-job-1 | `removeOnComplete: 2` | Retained initially |
| keep-job-2 | `removeOnComplete: 2` | Retained initially |
| keep-job-3 | `removeOnComplete: 2` | Older completed job removed when retention is evaluated |
| failed-job | `removeOnFail: false` | Retained after failure |

Verified that:
- Automatically removed jobs cannot be retrieved using `getJob()`.
- The count-based policy retains at most two completed jobs.
- Failed jobs remain available when `removeOnFail` is false.

### 7. Inspect Individual Jobs

Created `GET /cleanup-job/:id`.

```js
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
```

Test:

```http
GET http://localhost:3000/cleanup-job/JOB_ID
```

This endpoint helps verify whether a job is retained or removed.

### 8. queue.clean() – Clean Jobs in a Specific State

`queue.clean()` removes old jobs in a selected state.

Syntax:

```js
await cleanupQueue.clean(
  grace,
  limit,
  "completed"
);
```

Parameters:

- `grace`: Minimum job age in milliseconds.
- `limit`: Maximum number of jobs to remove.
- `state`: State of the jobs to clean.

**Remove up to 100 completed jobs older than 60 seconds:**

```js
await cleanupQueue.clean(
  60000,
  100,
  "completed"
);
```

**Remove failed jobs older than 60 seconds:**

```js
await cleanupQueue.clean(
  60000,
  100,
  "failed"
);
```

Created `DELETE /clean-completed-jobs`.

```js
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
```

Postman request:

```http
DELETE http://localhost:3000/clean-completed-jobs
```

Used `grace: 0` to remove eligible completed jobs without waiting for them to age.

The returned job IDs can be used to verify which jobs were removed.

### 9. queue.drain() – Remove Waiting Jobs

`queue.drain()` removes waiting jobs and can optionally remove delayed jobs.

**Remove waiting jobs:**

```js
await cleanupQueue.drain();
```

**Remove waiting and delayed jobs:**

```js
await cleanupQueue.drain(true);
```

Practical testing:

Created `POST /add-waiting-jobs`.

```js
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
```

Stopped the worker to ensure the jobs remained waiting.

Created `DELETE /drain-queue`.

```js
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
```

Postman request:

```http
DELETE http://localhost:3000/drain-queue
```

Verified removed jobs using:

```http
GET http://localhost:3000/cleanup-job/JOB_ID
```

Expected: `404 Job not found`.

Important: `drain()` does not remove active, completed, failed, or waiting-children jobs.

### 10. queue.obliterate() – Delete the Entire Queue

`queue.obliterate()` removes all jobs and queue data.

Syntax:

```js
await cleanupQueue.obliterate();
```

Created `DELETE /obliterate-queue`.

```js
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
```

Practical testing:

1. Added waiting jobs.
2. Stopped the cleanup worker.
3. Called the obliterate endpoint.
4. Checked the previous job IDs.
5. Verified that the jobs were no longer available.

Postman request:

```http
DELETE http://localhost:3000/obliterate-queue
```

Expected response:

```json
{
  "message": "Queue completely deleted"
}
```

**Important:** `obliterate()` is destructive. By default, the queue must not have active jobs. Stop or gracefully shut down workers before using it.

The following option exists:

```js
await cleanupQueue.obliterate({
  force: true,
});
```

This bypasses the normal active-job restriction and should be used with extreme caution.

### 11. queue.getJobCounts() – Monitor Queue Statistics

Created `GET /cleanup-queue-stats`.

```js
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
```

Postman request:

```http
GET http://localhost:3000/cleanup-queue-stats
```

Example response:

```json
{
  "wait": 3,
  "active": 0,
  "completed": 5,
  "failed": 1,
  "delayed": 0
}
```

The values represent the current queue counts and will vary according to actual jobs.

### 12. job.remove() – Remove an Individual Job

Sometimes we need to delete one particular job without affecting the rest of the queue.

Example: A user cancels a scheduled reminder.

BullMQ provides:

```js
await job.remove();
```

Created `DELETE /remove-cleanup-job/:id`.

```js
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
```

Practical testing:

1. Stopped the cleanup worker.
2. Added waiting jobs.
3. Selected an individual job ID.
4. Called the remove endpoint.
5. Verified that the job was no longer available.

Postman request:

```http
DELETE http://localhost:3000/remove-cleanup-job/JOB_ID
```

Important:
- Active, locked jobs cannot normally be removed using `job.remove()`.
- Removing jobs involved in FlowProducer relationships requires additional care because dependencies can be affected.

### 13. queue.getJobs() – Retrieve Jobs by State

BullMQ provides `queue.getJobs()` to retrieve jobs from selected states.

Example:

```js
const jobs = await cleanupQueue.getJobs(
  ["waiting", "active", "completed", "failed", "delayed"],
  0,
  49
);

console.log(jobs);
```

Parameters:

- First argument: Job states to retrieve.
- Second argument: Starting index.
- Third argument: Ending index.

Created `GET /list-cleanup-jobs`.

```js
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
```

Postman request:

```http
GET http://localhost:3000/list-cleanup-jobs
```

This is useful for building admin dashboards and job monitoring interfaces.

### 14. Comparison of Queue Cleanup Methods

| Method | Purpose |
|---|---|
| `removeOnComplete` | Automatically remove completed jobs |
| `removeOnFail` | Automatically remove failed jobs |
| `job.remove()` | Remove one particular job |
| `queue.clean()` | Remove old jobs in a selected state |
| `queue.drain()` | Remove waiting jobs |
| `queue.drain(true)` | Remove waiting and delayed jobs |
| `queue.obliterate()` | Delete the entire queue |
| `queue.getJobCounts()` | Get job counts by state |
| `queue.getJobs()` | Retrieve jobs by state |

### 15. Important Behaviour of Cleanup Methods

Consider a queue containing:

| Job state | Number of jobs |
|---|---:|
| Waiting | 5 |
| Delayed | 3 |
| Active | 2 |
| Completed | 10 |
| Failed | 4 |
| **Total** | **24** |

After executing:

```js
await cleanupQueue.drain(true);
```

The result is:

| Job state | Remaining jobs |
|---|---:|
| Waiting | 0 |
| Delayed | 0 |
| Active | 2 |
| Completed | 10 |
| Failed | 4 |
| **Total** | **16** |

The 5 waiting jobs and 3 delayed jobs are removed.

Active, completed, and failed jobs remain.

### 16. Important Concepts Learned

- Job retention and Redis storage management.
- Automatic removal using `removeOnComplete` and `removeOnFail`.
- Count-based and age-based retention.
- Lazy cleanup behaviour.
- Manual cleanup using `queue.clean()`.
- Removing waiting and delayed jobs using `queue.drain()`.
- Completely deleting a queue using `queue.obliterate()`.
- Removing individual jobs using `job.remove()`.
- Monitoring job counts using `queue.getJobCounts()`.
- Retrieving jobs using `queue.getJobs()`.
- Understanding the difference between queue cleanup operations.
- Testing cleanup operations using Express APIs and Postman.

---

**Lesson 10 Status: Completed**

Successfully implemented job retention, automatic job removal, individual job deletion, state-based cleanup, waiting and delayed job removal, complete queue deletion, and queue monitoring using BullMQ and Redis.

## Lesson 11: Stalled Jobs, Worker Recovery, Sandboxed Processors and Idempotency

### 1. What is a Stalled Job?

A stalled job is a job that was picked up by a worker but whose lock was not renewed before it expired.

BullMQ uses Redis locks to ensure that a worker owns a job while processing it.

Normal flow:

`Waiting → Active → Completed`

When a worker crashes:

`Active → Stalled detection → Waiting → Another worker processes it`

If the allowed stalled recovery count is exceeded, the job moves to the failed state.

**Important:** `stalled` is an event, not a normal job state.

### 2. Important Worker Configuration

```js
{
  lockDuration: 10000,
  stalledInterval: 5000,
  maxStalledCount: 1
}
```

| Option | Purpose |
|---|---|
| `lockDuration` | How long a job lock remains valid without renewal |
| `lockRenewTime` | Controls lock renewal timing; normally managed automatically |
| `stalledInterval` | How frequently stalled jobs are checked |
| `maxStalledCount` | Maximum allowed stalled recoveries before failure |

Default values commonly used by BullMQ:
- `lockDuration`: 30 seconds
- `stalledInterval`: 30 seconds
- `maxStalledCount`: 1
- `lockRenewTime`: approximately half the lock duration

### 3. Practical 1: Simulating Worker Crash

Created:

- `queues/stalledQueue.js`
- `workers/crashWorker.js`
- `workers/recoveryWorker.js`

API endpoint:

`POST /add-stalled-job`

Job payload:

```js
{
  orderId: 501,
  customer: "Arun"
}
```

The crash worker simulated a 60-second processing operation.

Configuration:

```js
lockDuration: 10000,
stalledInterval: 5000,
maxStalledCount: 1
```

Test procedure:

1. Started the API.
2. Started `crashWorker.js`.
3. Added a job through Postman.
4. Waited until the worker started processing.
5. Forcefully terminated the worker process using Windows `taskkill /PID <PID> /F`.
6. Started `recoveryWorker.js`.
7. Waited for BullMQ to detect the stalled job.
8. Verified that the recovery worker processed it successfully.

Observed output:

```text
Recovery worker started...
Detected stalled job: 1
Recovery worker picked up the job!
Job ID: 1
Order ID: 501
Order processed successfully by recovery worker!
Recovered job 1 completed
```

**Result:** BullMQ successfully recovered the job after the original worker crashed.

### 4. Practical 2: Testing maxStalledCount

Tested the configuration:

```js
maxStalledCount: 1
```

Scenario:

1. Worker 1 picks up a job and crashes.
2. BullMQ detects the first stall and allows recovery.
3. Worker 2 picks up the job and crashes again.
4. BullMQ detects another stall.
5. The job moves to the failed state because the allowed recovery count was exceeded.

### 5. Practical 3: CPU-intensive Tasks and Event Loop Blocking

Created:

`workers/cpuWorker.js`

Simulated CPU-intensive work:

```js
const start = Date.now();

while (Date.now() - start < 15000) {
  // Blocking the event loop
}
```

Configuration:

```js
lockDuration: 10000,
stalledInterval: 5000,
maxStalledCount: 1
```

The worker blocked the Node.js event loop for 15 seconds while the lock duration was 10 seconds.

Observed output:

```text
CPU worker started...
CPU worker active: 2
CPU worker started job: 2
CPU-intensive task finished!

Error: Missing lock for job 2. moveToFinished
```

Recovery worker output:

```text
Recovery worker started...
Detected stalled job: 2
Recovery worker picked up the job!
Job ID: 2
Order ID: undefined
Order processed successfully by recovery worker!
Recovered job 2 completed
```

The `Order ID: undefined` occurred because the CPU test payload contained `taskName`, not `orderId`.

**What was learned:**

- CPU-intensive synchronous work blocks the event loop.
- Lock renewal cannot happen while the event loop is blocked.
- The Redis lock expires.
- Another worker may recover the job.
- The original worker can receive a `Missing lock` error when attempting to complete the job.

### 6. Practical 4: Sandboxed Processors

Sandboxed processors run job processing separately from the main worker process.

Created:

- `workers/processors/cpuProcessor.cjs`
- `workers/sandboxWorker.js`

Processor:

```js
module.exports = async function (job) {
  console.log("Sandbox processor started:", job.id);

  const start = Date.now();

  while (Date.now() - start < 15000) {
    // Simulate CPU-intensive work
  }

  console.log("Sandbox CPU task finished!");

  return {
    success: true,
    taskName: job.data.taskName,
    processedBy: "Sandbox processor",
  };
};
```
instead of processes we also have WorkerThreads 
```js
const worker = new Worker(
  "stalled-queue",
  processorUrl,
  {
    {
    connection: queueRedisConnection,
  },
    useWorkerThreads: true,
  }
);
```

Worker:

```js
import { Worker } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

const processorUrl = new URL(
  "./processors/cpuProcessor.cjs",
  import.meta.url
);

const worker = new Worker(
  "stalled-queue",
  processorUrl,
  {
    {
    connection: queueRedisConnection,
  },
    lockDuration: 10000,
    stalledInterval: 5000,
    maxStalledCount: 1,
  }
);
```

Used `.cjs` because the project uses ES modules (`"type": "module"`).

Observed output:

```text
Sandbox worker started...
Sandbox worker active: 4
Sandbox processor started: 4
Sandbox CPU task finished!
Sandbox worker completed: 4
Result: {
  success: true,
  taskName: 'Heavy calculation',
  processedBy: 'Sandbox processor'
}
```

**Result:** The 15-second CPU-intensive task completed without losing the lock.

### 7. Practical 5: Idempotency and Duplicate Job Processing

Idempotency means executing the same operation multiple times produces the same final result as executing it once.

Real-world example: A payment job charges ₹5,000, but the worker crashes before marking the job completed. Another worker receives the same job and could charge the customer again.

To prevent this, use an idempotency key.

Example payload:

```js
{
  orderId: 501,
  amount: 5000,
  idempotencyKey: "payment-order-501"
}
```

Created:

- `queues/idempotencyQueue.js`
- `workers/idempotencyWorker.js`

API endpoint:

`POST /add-duplicate-payment-jobs`

Added two jobs with different BullMQ job IDs but the same idempotency key.

For the learning demonstration, used an in-memory `Map`:

```js
const processedPayments = new Map();

if (processedPayments.has(idempotencyKey)) {
  return {
    ...processedPayments.get(idempotencyKey),
    duplicate: true,
  };
}

// Simulate payment processing

processedPayments.set(idempotencyKey, paymentResult);
```

Observed output:

```text
Processing job: 1
Idempotency key: payment-order-501
Processing payment...
Payment successful!
Job 1 completed

Processing job: 2
Idempotency key: payment-order-501
Duplicate payment detected!
Returning previous payment result.
Job 2 completed
```

First job result:

```js
{
  orderId: 501,
  amount: 5000,
  status: "success",
  paymentId: "PAY-501",
  duplicate: false
}
```

Second job result:

```js
{
  orderId: 501,
  amount: 5000,
  status: "success",
  paymentId: "PAY-501",
  duplicate: true
}
```

**Result:** Two jobs were processed, but the simulated payment was performed only once.

### 8. Production Considerations

The in-memory `Map` is only for learning. It is not production-ready because:

- Data disappears when the process restarts.
- Multiple worker processes have separate Maps.
- A crash between an external payment and saving the result can cause duplicate side effects.

Production recommendations:

1. Use payment provider idempotency keys.
2. Store idempotency keys and results persistently in PostgreSQL.
3. Add a unique constraint on `idempotency_key`.
4. Handle concurrent requests and transactions safely.
5. Design job processors to be idempotent.

Example PostgreSQL table:

```sql
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL,
    idempotency_key VARCHAR(255) UNIQUE NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    status VARCHAR(30) NOT NULL
);
```

### 9. Important Concepts for Interviews

| Concept | Meaning |
|---|---|
| Stalled job | Job whose lock was not renewed |
| Redis lock | Protects ownership of an active job |
| `lockDuration` | Lock validity duration |
| `stalledInterval` | Stalled-job checking interval |
| `maxStalledCount` | Allowed stalled recoveries |
| Event loop blocking | Prevents normal asynchronous work from running |
| Sandboxed processor | Executes processing separately from the main worker |
| Idempotency | Prevents duplicate side effects |
| At-least-once processing | A job may execute more than once |

### 10. Lesson 11 Summary

- Practised worker crash simulation and stalled-job recovery.
- Tested `maxStalledCount` and failure after repeated stalls.
- Understood how CPU-intensive tasks block the Node.js event loop.
- Investigated the `Missing lock` error.
- Implemented sandboxed processors for CPU-intensive work.
- Implemented idempotency to prevent duplicate payment processing.
- Understood the difference between learning demonstrations and production-ready idempotency.

**Lesson 11 completed successfully.**

# Lesson 16: BullMQ Production Setup

## 1. Introduction

The objective of this lesson is to prepare the existing BullMQ learning project for production environments.

Topics covered:
- Environment configuration
- Centralized Redis configuration
- Redis persistence and reliability
- Producer and Worker connection management
- Redis connection error handling
- Automatic reconnection and recovery
- Sandboxed processors for CPU-intensive tasks

## 2. Environment Variables and Centralized Configuration

### Why centralized configuration?

Previously, Redis connection details were hardcoded in individual Queue and Worker files.

Production applications may use different Redis hosts, ports, passwords and TLS settings.

Centralized configuration avoids repeating connection details.

### Dependencies

```bash
npm install dotenv
```

### .env

```env
NODE_ENV=development

REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_USERNAME=
REDIS_PASSWORD=
REDIS_TLS=false
```

### config/redis.js

```js
import "dotenv/config";

export const redisConnection = {
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: Number(process.env.REDIS_PORT || 6379),
  username: process.env.REDIS_USERNAME || undefined,
  password: process.env.REDIS_PASSWORD || undefined,
};
```

Queues and Workers import the centralized configuration instead of hardcoding Redis details.

### .gitignore

```gitignore
node_modules/
.env
.env.*
!.env.example
```

An `.env.example` file contains the required variable names without exposing actual credentials.

**Practical work:**
- Installed dotenv.
- Created `.env`.
- Created `config/redis.js`.
- Updated Queue and Worker connection configurations.
- Tested the email API and Worker.

## 3. Redis Production Configuration

### Why Redis production configuration?

BullMQ stores job data and queue information in Redis. We need to protect queue data against unexpected restarts and memory eviction.

### Docker Compose configuration

```yaml
services:
  redis:
    image: redis:7-alpine
    container_name: bullmq-redis
    restart: unless-stopped

    ports:
      - "127.0.0.1:6379:6379"

    volumes:
      - redis_data:/data

    command:
      - redis-server
      - --appendonly
      - "yes"
      - --appendfsync
      - everysec
      - --maxmemory-policy
      - noeviction

    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 3s
      retries: 5

volumes:
  redis_data:
```

### Important configurations

| Configuration | Purpose |
|---|---|
| `restart: unless-stopped` | Restarts Redis after unexpected termination |
| `appendonly yes` | Enables AOF persistence |
| `appendfsync everysec` | Periodically writes AOF data to disk |
| `maxmemory-policy noeviction` | Prevents Redis from evicting queue keys |
| `healthcheck` | Checks Redis availability |
| `redis_data` | Persists Redis data using a Docker volume |

### Important Redis commands

Start Redis:

```bash
docker compose up -d
```

Check container status:

```bash
docker compose ps
```

Check Redis connection:

```bash
docker exec -it bullmq-redis redis-cli ping
```

Expected:

```text
PONG
```

Verify AOF:

```bash
docker exec -it bullmq-redis redis-cli CONFIG GET appendonly
```

Verify fsync:

```bash
docker exec -it bullmq-redis redis-cli CONFIG GET appendfsync
```

Verify memory policy:

```bash
docker exec -it bullmq-redis redis-cli CONFIG GET maxmemory-policy
```

Expected values:

```text
appendonly: yes
appendfsync: everysec
maxmemory-policy: noeviction
```

**Important:** `noeviction` prevents arbitrary key eviction, but Redis can reject writes when it reaches its memory limit. Monitor memory usage and allocate sufficient capacity.

## 4. Producer and Worker Redis Connections

API producers and background Workers have different connection requirements.

### Producer

- Receives HTTP requests.
- Adds jobs to Redis.
- Should fail quickly when Redis is unavailable.

### Worker

- Processes background jobs.
- Should wait for Redis to reconnect.
- Should resume processing when Redis becomes available.

### config/redis.js – Production connection configuration

```js
import "dotenv/config";

const commonRedisConfig = {
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: Number(process.env.REDIS_PORT || 6379),

  username: process.env.REDIS_USERNAME || undefined,
  password: process.env.REDIS_PASSWORD || undefined,

  retryStrategy(times) {
    return Math.min(times * 1000, 20000);
  },

  ...(process.env.REDIS_TLS === "true"
    ? { tls: {} }
    : {}),
};

export const queueRedisConnection = {
  ...commonRedisConfig,
  maxRetriesPerRequest: 3,
  enableOfflineQueue: false,
};

export const workerRedisConnection = {
  ...commonRedisConfig,
  maxRetriesPerRequest: null,
};
```

### Important options

| Option | Meaning |
|---|---|
| `maxRetriesPerRequest: 3` | Limits retries for producer commands |
| `maxRetriesPerRequest: null` | Allows worker commands to wait for Redis reconnection |
| `enableOfflineQueue: false` | Prevents producer commands from being queued offline |
| `retryStrategy` | Controls reconnection delay |
| `tls` | Enables TLS when required by the Redis provider |

### Queue usage

```js
import { Queue } from "bullmq";
import { queueRedisConnection } from "../config/redis.js";

export const emailQueue = new Queue("email-queue", {
  connection: queueRedisConnection,
});
```

### Worker usage

```js
import { Worker } from "bullmq";
import { workerRedisConnection } from "./config/redis.js";

const worker = new Worker(
  "email-queue",
  async (job) => {
    console.log("Processing:", job.id);

    return {
      success: true,
    };
  },
  {
    connection: workerRedisConnection,
  }
);
```

Use the producer connection for Queue instances and the worker connection for Worker and QueueEvents instances.

## 5. Redis Connection Error Handling

Redis may become unavailable because of:
- Container restarts
- Network failures
- Redis server crashes
- Infrastructure maintenance

### Queue error listener

```js
emailQueue.on("error", (error) => {
  console.error("[EMAIL QUEUE ERROR]", error.message);
});
```

### Worker error listener

```js
worker.on("error", (error) => {
  console.error("[EMAIL WORKER ERROR]", error.message);
});
```

### Job event listeners

```js
worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, error) => {
  console.error(`Job ${job?.id} failed:`, error.message);
});
```

Important distinction:

- `error`: Infrastructure or worker-level error.
- `failed`: A job processing attempt failed.

A Redis connection error does not automatically mean that every job has failed.

## 6. API Error Handling

The API should handle job submission failures gracefully.

Example:

```js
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
```

HTTP 503 means Service Unavailable.

In a production application, distinguish Redis infrastructure errors from validation errors and other application errors before selecting the HTTP status code.

## 7. Redis Failure and Recovery – Practical Scenario

Test scenario:

1. Started the API and Worker.
2. Stopped Redis using Docker Compose.
3. Tested job submission through Postman.
4. Expected the API to return HTTP 503 when Redis was unavailable.
5. Restarted Redis.
6. Verified Redis connectivity using `redis-cli ping`.
7. Retested job submission.
8. Expected the Worker to resume normal processing.

Commands:

```bash
docker compose stop redis
```

Restart:

```bash
docker compose start redis
```

Verify:

```bash
docker exec -it bullmq-redis redis-cli ping
```

**Important production consideration:**

A failed API request does not always prove that Redis rejected the job. The job may have been accepted before the connection was interrupted. Blindly retrying can create duplicates.

Use deterministic job IDs or persistent idempotency mechanisms when appropriate.

## 8. Sandboxed Processors for CPU-intensive Tasks

Sandboxed processors were also explored as part of production reliability.

### Problem with normal CPU-intensive processing

A synchronous CPU-intensive operation blocks the Node.js event loop.

This prevents normal asynchronous work, including BullMQ lock renewal.

Example:

```js
const start = Date.now();

while (Date.now() - start < 15000) {
  // CPU-intensive operation
}
```

If the lock expires before renewal, BullMQ may detect the job as stalled.

### Observed error

```text
CPU-intensive task finished!

Error: Missing lock for job 2. moveToFinished
```

### Sandboxed processor

Created:

- `workers/processors/cpuProcessor.cjs`
- `workers/sandboxWorker.js`

Processor:

```js
module.exports = async function (job) {
  console.log("Sandbox processor started:", job.id);

  const start = Date.now();

  while (Date.now() - start < 15000) {
    // CPU-intensive work
  }

  console.log("Sandbox CPU task finished!");

  return {
    success: true,
    taskName: job.data.taskName,
    processedBy: "Sandbox processor",
  };
};
```

Worker:

```js
import { Worker } from "bullmq";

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
```

The `.cjs` extension was used to explicitly identify the CommonJS processor in the project's ES-module environment.

### Observed output

```text
Sandbox worker started...
Sandbox worker active: 4
Sandbox processor started: 4
Sandbox CPU task finished!
Sandbox worker completed: 4

Result: {
  success: true,
  taskName: 'Heavy calculation',
  processedBy: 'Sandbox processor'
}
```

**Result:** The CPU-intensive operation completed successfully without losing the job lock in this experiment.

Sandboxed processors run separately from the main worker process by default, allowing the main worker to continue handling BullMQ operations.

## 9. Production Security Considerations

- Do not expose Redis publicly.
- Use Redis authentication and TLS when supported.
- Keep credentials in environment variables or a secret manager.
- Restrict Redis access to trusted application services.
- Monitor Redis memory usage and connection count.
- Keep `.env` out of Git.
- Use persistent Redis storage.
- Design processors to handle duplicate execution safely.

## 10. Topics Remaining in Lesson 16

The following topics are still pending:

1. Graceful Shutdown – `worker.close()`, SIGINT and SIGTERM.
2. Centralized Logging – Winston/Pino and structured logs.
3. Job Monitoring and Alerts – Queue health, job counts and failure monitoring.
4. Worker Scaling and Deployment – Multiple workers, concurrency and Docker deployment.
5. Production Checklist – Security, reliability and deployment validation.

## 11. Lesson 16 Progress Summary

Covered:
- Centralized environment configuration.
- Redis persistence using AOF.
- Redis memory policy and Docker healthchecks.
- Separate producer and worker Redis connections.
- Redis error handling and reconnection concepts.
- API handling of Redis unavailability.
- Sandboxed processors for CPU-intensive jobs.

**Lesson 16 is still in progress.** Complete the remaining production topics before marking this lesson finished.