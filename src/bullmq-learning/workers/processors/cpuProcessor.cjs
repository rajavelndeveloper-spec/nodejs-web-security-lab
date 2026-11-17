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