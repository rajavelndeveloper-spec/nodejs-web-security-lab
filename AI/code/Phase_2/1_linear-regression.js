const X = [1, 2, 3, 4, 5];
const y = [101,201,301,401,501];

let weight = 0;
let bias = 0;

const learningRate = 0.01;
const epochs = 1000;

for (let epoch = 0; epoch < epochs; epoch++) {

  let weightGradient = 0;
  let biasGradient = 0;

  const n = X.length;

  for (let i = 0; i < n; i++) {

    const prediction = weight * X[i] + bias;

    const error = prediction - y[i];

    weightGradient += error * X[i];
    biasGradient += error;

  }

  weightGradient = (2 / n) * weightGradient;
  biasGradient = (2 / n) * biasGradient;

  weight -= learningRate * weightGradient;
  bias -= learningRate * biasGradient;

}

console.log("Trained weight:", weight);
console.log("Trained bias:", bias);

function predict(input) {
  return weight * input + bias;
}

console.log("Prediction:", predict(6));