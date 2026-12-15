
// model-parameters.js

function neuron(inputs, weights, bias) {
    // Calculate weighted sum
    let weightedSum = 0;

    for (let i = 0; i < inputs.length; i++) {
        weightedSum += inputs[i] * weights[i];
    }

    // Add bias
    const output = weightedSum + bias;

    return output;
}

// Input features
const inputs = [2, 3, 4];

// Original weights
const weights = [0.5, 1, 1.5];

// Bias
const bias = 2;

// Original prediction
const originalOutput = neuron(inputs, weights, bias);

console.log("Original Output:", originalOutput);

// Change only the first weight
const newWeights = [1, 1, 1.5];

// New prediction
const newOutput = neuron(inputs, newWeights, bias);

console.log("New Output:", newOutput);
