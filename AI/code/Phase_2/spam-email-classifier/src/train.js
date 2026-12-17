const emails = require("../data/emails");
const preprocessText = require("./preprocess");

function trainNaiveBayes(emails) {
  const model = {
    spam: {
      emailCount: 0,
      wordCounts: {},
      totalWords: 0
    },

    ham: {
      emailCount: 0,
      wordCounts: {},
      totalWords: 0
    },

    vocabulary: new Set()
  };

  for (const email of emails) {
    const label = email.label;
    const words = preprocessText(email.text);

    model[label].emailCount++;

    for (const word of words) {
      model.vocabulary.add(word);

      model[label].wordCounts[word] =
        (model[label].wordCounts[word] || 0) + 1;

      model[label].totalWords++;
    }
  }

  return model;
}

module.exports = trainNaiveBayes;