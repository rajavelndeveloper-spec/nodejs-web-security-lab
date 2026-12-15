
const actualPrices = [100000, 200000, 300000, 400000];
const predictedPrices = [110000, 190000, 320000, 380000];

function evaluateRegression(actual, predicted) {
  if (actual.length === 0 || actual.length !== predicted.length) {
    throw new Error("Arrays must have equal, non-zero lengths");
  }

  let absoluteError = 0;
  let squaredError = 0;

  for (let i = 0; i < actual.length; i++) {
    const error = actual[i] - predicted[i];

    absoluteError += Math.abs(error);
    squaredError += error ** 2;
  }

  const mae = absoluteError / actual.length;
  const mse = squaredError / actual.length;
  const rmse = Math.sqrt(mse);

  return { mae, mse, rmse };
}

const results = evaluateRegression(
  actualPrices,
  predictedPrices
);

console.log(results);
