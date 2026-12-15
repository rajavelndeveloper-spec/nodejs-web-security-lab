// Remember these two rules
// 1. True = Correct
// 2. False = Wrong

// Now remember:
// - Positive = Model predicted Spam
// - Negative = Model predicted Not Spam
// Memory table
// Term	  Memory trick	               Meaning
// TP	 True + Positive	    Correctly predicted Spam
// FP	 False + Positive	    Wrongly predicted Spam
// TN	 True + Negative	    Correctly predicted Not Spam
// FN	 False + Negative	    Wrongly predicted Not Spam
function evaluateClassification(actual, predicted) {
  if (
    actual.length === 0 ||
    actual.length !== predicted.length
  ) {
    throw new Error("Arrays must have equal, non-zero lengths");
  }

  let TP = 0;
  let TN = 0;
  let FP = 0;
  let FN = 0;

  for (let i = 0; i < actual.length; i++) {
    if (actual[i] === 1 && predicted[i] === 1) {
      TP++;
    } else if (actual[i] === 0 && predicted[i] === 0) {
      TN++;
    } else if (actual[i] === 0 && predicted[i] === 1) {
      FP++;
    } else {
      FN++;
    }
  }

  const accuracy = (TP + TN) / actual.length;
  const precision = TP + FP === 0 ? 0 : TP / (TP + FP);
  const recall = TP + FN === 0 ? 0 : TP / (TP + FN);

  return {
    TP,
    TN,
    FP,
    FN,
    accuracy,
    precision,
    recall
  };
}

const actual =    [1, 1, 1, 1, 0, 0, 0, 0, 0, 0];
const predicted = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0];

console.log(evaluateClassification(actual, predicted));
