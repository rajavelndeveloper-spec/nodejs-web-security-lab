const emails = require("../data/emails");

const trainNaiveBayes = require("./train");
const predictEmail = require("./predict");

// Training
const model = trainNaiveBayes(emails);

console.log("Training completed!");

// Test new emails
const testEmails = [
  "free cash prize",
  "meeting project tomorrow",
  "claim your free money",
  "send the report today"
];

for (const email of testEmails) {
  const result = predictEmail(email, model);

  console.log({
    email,
    prediction: result.prediction
  });
}