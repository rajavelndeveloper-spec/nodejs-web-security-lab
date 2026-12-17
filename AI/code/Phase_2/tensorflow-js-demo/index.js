const tf = require("@tensorflow/tfjs");
async function main() {
  // Training data
  const inputs = tf.tensor2d([
    [1],
    [2],
    [3],
    [4],
    [5]
  ]);

  const outputs = tf.tensor2d([
    [20],
    [35],
    [50],
    [65],
    [80]
  ]);

  // Create model
  const model = tf.sequential();

  model.add(
    tf.layers.dense({
      units: 1,
      inputShape: [1]
    })
  );

  // Configure training
  model.compile({
    optimizer: tf.train.sgd(0.01),
    loss: "meanSquaredError"
  });

  // Train model
  await model.fit(inputs, outputs, {
    epochs: 200
  });

  // Make prediction
  const prediction = model.predict(
    tf.tensor2d([[6]])
  );

  prediction.print();

  // Clean up tensors
  inputs.dispose();
  outputs.dispose();
  prediction.dispose();
}

main();