const trainingData = [
  { size: 1000, price: 20 },
  { size: 1500, price: 30 },
  { size: 2000, price: 40 },
  { size: 2500, price: 50 }
];

const testData = [
  { size: 3000, price: 60 },
  { size: 3500, price: 70 }
];

// Model 1: Underfitting
function underfitModel(size) {
  return 20;
}

// Model 2: Good general pattern
function goodModel(size) {
  return size * 0.02;
}

// Model 3: Memorization
function overfitModel(size) {
  const record = trainingData.find(
    house => house.size === size
  );

  return record ? record.price : 0;
}

function calculateMAE(model, data) {
  const totalError = data.reduce((sum, house) => {
    return sum + Math.abs(
      house.price - model(house.size)
    );
  }, 0);

  return totalError / data.length;
}

console.log("Underfit training error:",
  calculateMAE(underfitModel, trainingData));

console.log("Underfit test error:",
  calculateMAE(underfitModel, testData));

console.log("Good model training error:",
  calculateMAE(goodModel, trainingData));

console.log("Good model test error:",
  calculateMAE(goodModel, testData));

console.log("Overfit training error:",
  calculateMAE(overfitModel, trainingData));

console.log("Overfit test error:",
  calculateMAE(overfitModel, testData));