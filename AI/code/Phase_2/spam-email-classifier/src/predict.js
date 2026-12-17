const preprocessText = require("./preprocess");

function predictEmail(text, model) {
  const words = preprocessText(text);

  const vocabularySize = model.vocabulary.size;
  const totalEmails =
    model.spam.emailCount + model.ham.emailCount;

  const scores = {};

  for (const label of ["spam", "ham"]) {
    const classData = model[label];

    // Prior probability
    let score = Math.log(
      classData.emailCount / totalEmails
    );

    // Add word probabilities
    for (const word of words) {
      const count =
        classData.wordCounts[word] || 0;

      const probability =
        (count + 1) /
        (classData.totalWords + vocabularySize);

      score += Math.log(probability);
    }

    scores[label] = score;
  }
  console.log("scores",scores)

  const prediction =
    scores.spam > scores.ham ? "spam" : "ham";

  return {
    prediction,
    scores
  };
}

module.exports = predictEmail;