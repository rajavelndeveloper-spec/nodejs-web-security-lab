
const X = [1, 2, 3, 4, 5, 6];
const Y = [0, 0, 0, 1, 1, 1];

// Model parameters
let weight = 0;
let bias = 0;

const learningRate = 0.1;
const epochs = 5000;

// Sigmoid function
function sigmoid(z) {
  return 1 / (1 + Math.exp(-z));
}

// Predict probability
function predictProbability(x) {
  const z = weight * x + bias;
  return sigmoid(z);
}

// Training using gradient descent
const n = X.length;

for (let epoch = 0; epoch < epochs; epoch++) {
  let dw = 0;
  let db = 0;

  for (let i = 0; i < n; i++) {
    const probability = predictProbability(X[i]);
    const error = probability - Y[i];

    dw += error * X[i];
    db += error;
  }

  dw /= n;
  db /= n;

  weight -= learningRate * dw;
  bias -= learningRate * db;
}

console.log("Learned weight:", weight);
console.log("Learned bias:", bias);

// Inference
function predictClass(hours) {
  const probability = predictProbability(hours);

  return {
    probability,
    prediction: probability >= 0.5 ? 1 : 0
  };
}

console.log("4 hours:", predictClass(4));
console.log("2 hours:", predictClass(2));
console.log("5 hours:", predictClass(5));
