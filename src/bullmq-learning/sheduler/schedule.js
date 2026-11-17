import { emailQueue } from "../queues/emailQueue.js";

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
// const schedulers = await emailQueue.getJobSchedulers();

console.log(schedulers);
}

createDailyReminder()
  .catch(console.error);