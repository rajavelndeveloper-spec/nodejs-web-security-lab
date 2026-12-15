
function trainLinearRegression(data, epochs = 1000, learningRate = 0.0000001) {
  let weight = 0;
  let bias = 0;

  const n = data.length;

  for (let epoch = 0; epoch < epochs; epoch++) {
    let weightGradient = 0;
    let biasGradient = 0;

    for (const house of data) {
      const prediction = weight * house.area + bias;
      const error = prediction - house.price;

      weightGradient += (2 / n) * error * house.area;
      biasGradient += (2 / n) * error;
    }

    weight -= learningRate * weightGradient;
    bias -= learningRate * biasGradient;
  }

  return { weight, bias };
}

// Train ONLY on training data
const model = trainLinearRegression(trainingData);

function predict(model, area) {
  return model.weight * area + model.bias;
}

// Evaluate ONLY on testing data
let totalError = 0;

for (const house of testingData) {
  const prediction = predict(model, house.area);
  const error = prediction - house.price;

  totalError += Math.abs(error);
}

const mae = totalError / testingData.length;

console.log("Learned model:", model);
console.log("Testing MAE:", mae);
