function neuron(inputs, weights, bias) {
  let total = bias;

  for (let i = 0; i < inputs.length; i++) {
    total += inputs[i] * weights[i];
  }

  // Apply ReLU activation
  return Math.max(0, total);
}

const inputs = [10, 5];

const weights = [0.8, 0.6];

const bias = 1;

const prediction = neuron(inputs, weights, bias);

console.log("Prediction:", prediction);