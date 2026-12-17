# Rajavel AI --- Phase 1: AI Fundamentals

**Complete notes for all 12 lessons**, from the first introduction to AI
through the house-price mini-project. All programming examples use
JavaScript and Node.js.

> Important learning distinction: some examples in this phase are
> deliberately simple, manually written rules. They demonstrate an idea
> but are not genuine ML training. The difference is explained
> throughout.

## How to use this README

-   Follow the lessons in order.
-   Save examples in `.js` files and run them with `node filename.js`.
-   Complete the practice tasks.
-   Review the glossary and checklist before starting Phase 2.

## Prerequisites

Basic JavaScript: variables, arrays, objects, functions, loops,
conditionals, `map`, `filter`, and `reduce`. Install Node.js and use a
code editor.

------------------------------------------------------------------------

# Lesson 1 --- What is Artificial Intelligence?

## Definition

Artificial Intelligence (AI) is the broad field of building computer
systems that perform tasks commonly associated with human intelligence:
recognizing patterns, understanding language, making decisions, solving
problems, and generating content.

Examples: - Understanding or generating text. - Recognizing objects in
images. - Recommending products. - Detecting unusual transactions. -
Planning actions and making predictions.

AI does not mean a computer thinks exactly like a human. It describes
systems that perform tasks we consider intelligent.

## Traditional programming

A developer writes explicit rules and the computer follows them.

``` js
function isAdult(age) {
  return age >= 18;
}

console.log(isAdult(20)); // true
console.log(isAdult(15)); // false
```

The developer wrote the rule directly.

## Machine Learning

Machine Learning (ML) is an approach within AI. An algorithm learns
patterns from examples in data. Instead of writing every decision rule
manually, we provide examples and train a model.

A house-price dataset could contain area, bedrooms, age, and the actual
selling price. An ML algorithm can learn relationships between the
features and the price.

## Generative AI

Generative AI creates new content, such as text, images, audio, video,
or code. Many modern generative AI systems use deep-learning models.

## Comparison

  -----------------------------------------------------------------------
  Approach                How it works            Example
  ----------------------- ----------------------- -----------------------
  Traditional programming Developer writes        Check whether age is
                          explicit rules          above a threshold

  Machine Learning        Learns patterns from    Predict house price
                          examples                from historical data

  Generative AI           Generates new content   Generate a text
                                                  response
  -----------------------------------------------------------------------

## Simple prediction rule

``` js
const pricePerSquareFoot = 200;

function predictHousePrice(area) {
  return area * pricePerSquareFoot;
}

console.log(predictHousePrice(2500)); // 500000
```

This is **not a trained ML model**. The developer supplied `200`; the
program did not learn it from data. It is a manually specified rule that
demonstrates a prediction.

### Practice

1.  Give one example of traditional programming.
2.  Give one example of ML.
3.  Give one example of Generative AI.
4.  Explain why the house-price formula is not a trained model.

------------------------------------------------------------------------

# Lesson 2 --- AI vs ML vs Deep Learning

## Relationship

-   **AI:** The broad field.
-   **Machine Learning:** One approach within AI.
-   **Deep Learning:** ML methods based on neural networks with multiple
    layers.
-   **Generative AI:** Systems that generate content; many modern
    systems use deep learning.

A useful simplified hierarchy is
`AI → Machine Learning → Deep Learning`. Generative AI is better
understood as a capability/application area that often uses
deep-learning models, not simply the next level of that hierarchy.

## Examples

-   Chess program using manually written rules: traditional programming.
-   Recommendation system learning from purchase patterns: potentially
    ML.
-   Neural network recognizing objects in photos: deep learning.
-   Language model generating text: generative AI.

## Basic ML workflow

1.  Collect data.
2.  Clean and prepare data.
3.  Select an algorithm.
4.  Train the model using training data.
5.  Evaluate the model.
6.  Use the trained model for inference on new inputs.
7.  Monitor and improve the system.

``` text
Historical data
      |
      v
Data preparation
      |
      v
Training algorithm
      |
      v
Trained model
      |
      v
New input ---> Inference ---> Prediction
```

## Vocabulary

  Term         Meaning
  ------------ --------------------------------------------
  Data         Information used by a system
  Dataset      Collection of examples or records
  Algorithm    Procedure used to learn or solve a problem
  Model        Learned system that produces outputs
  Training     Learning from examples
  Inference    Using a model to produce an output
  Prediction   Output produced by a model
  Evaluation   Measuring model performance

## Rule-based recommendation demonstration

``` js
const purchases = [
  "mobile", "laptop", "mobile", "headphones", "mobile"
];

const counts = {};

for (const item of purchases) {
  counts[item] = (counts[item] || 0) + 1;
}

console.log(counts);
// { mobile: 3, laptop: 1, headphones: 1 }
```

This counts purchase categories. It is not a trained recommendation
model.

### Practice

Classify each: traditional programming, ML, deep learning, or generative
AI. 1. Chess program using hand-written rules. 2. Product
recommendations learned from user behavior. 3. Neural network
recognizing objects in photos. 4. Model generating a paragraph from a
prompt.

------------------------------------------------------------------------

# Lesson 3 --- Types of Machine Learning

## Supervised learning

Supervised learning uses labeled examples: each example has inputs and a
known correct target output.

    Area (sq ft)   Bedrooms    Price
  -------------- ---------- --------
            1000          2   200000
            1500          3   300000
            2000          4   400000

The area and bedrooms are features; price is the label.

Two common supervised tasks:

-   **Regression:** Predict a numerical value, such as house price,
    revenue, temperature, or delivery time.
-   **Classification:** Predict a category, such as spam/not spam,
    fraud/legitimate, or cat/dog.

## Unsupervised learning

Unsupervised learning uses data without supplied target labels. It
discovers structure or patterns, such as customer groups.

Example uses include customer segmentation and clustering.

``` js
const customers = [
  { name: "A", purchases: 15 },
  { name: "B", purchases: 2 },
  { name: "C", purchases: 12 },
  { name: "D", purchases: 1 }
];

const frequent = customers.filter(c => c.purchases >= 10);
const occasional = customers.filter(c => c.purchases < 10);

console.log({ frequent, occasional });
```

This is manually written threshold grouping, **not an
unsupervised-learning algorithm**. An algorithm such as K-Means can
learn clusters from data; that will be explored later.

## Reinforcement learning

An agent interacts with an environment, takes actions, and receives
rewards or penalties.

-   **Agent:** Learner or decision-maker.
-   **Environment:** World in which it operates.
-   **Action:** Choice made by the agent.
-   **Reward:** Feedback after an action.
-   **Policy:** Strategy for choosing actions.

``` js
const actions = [
  { name: "good move", reward: 10 },
  { name: "bad move", reward: -5 }
];

for (const action of actions) {
  console.log(action.name, action.reward);
}
```

This only illustrates reward values; it is not a reinforcement-learning
algorithm.

  Type            Data or feedback           Example
  --------------- -------------------------- --------------------------
  Supervised      Labeled examples           House-price prediction
  Unsupervised    Unlabeled data             Customer clustering
  Reinforcement   Rewards from interaction   Learning a game strategy

### Practice

Identify the learning type: 1. Predicting house prices from known
examples. 2. Grouping customers without supplied group labels. 3. An
agent learning from game rewards. 4. Detecting spam using labeled
emails.

------------------------------------------------------------------------

# Lesson 4 --- Neural Networks

## What is a neural network?

A neural network is an ML model made of connected computational units
called neurons. It can contain an input layer, hidden layers, and an
output layer. It learns by adjusting parameters such as weights and
biases.

## Artificial neuron

A simplified neuron: 1. Receives inputs. 2. Multiplies each input by a
corresponding weight. 3. Adds the results and a bias. 4. Applies an
activation function.

`z = (input1 × weight1) + (input2 × weight2) + bias`

``` js
function neuron(inputs, weights, bias) {
  let sum = bias;

  for (let i = 0; i < inputs.length; i++) {
    sum += inputs[i] * weights[i];
  }

  return sum;
}

console.log(neuron([2, 3], [0.5, 0.2], 1)); // 2.6
```

Calculation: `(2 × 0.5) + (3 × 0.2) + 1 = 2.6`.

## Activation function: ReLU

ReLU returns zero for negative inputs and returns the input itself for
positive inputs.

`ReLU(x) = max(0, x)`

``` js
function relu(value) {
  return Math.max(0, value);
}

console.log(relu(-3)); // 0
console.log(relu(5));  // 5
```

## Forward propagation

Forward propagation passes input values through the network to calculate
an output.

## Backpropagation

Backpropagation calculates how parameters contributed to prediction
error. The gradients it calculates are used by an optimizer to update
parameters during training.

  Term                  Meaning
  --------------------- ----------------------------------------------
  Neuron                Computational unit in a network
  Input                 Value supplied to the model
  Weight                Learned value controlling input contribution
  Bias                  Additional learned value
  Activation            Function applied to a neuron's result
  Forward propagation   Computing the network output
  Backpropagation       Calculating gradients for learning

The code above is a single-neuron calculation, not a complete trained
neural network.

### Practice

1.  What does a weight do?
2.  What is a bias?
3.  What does ReLU return for `-4`?
4.  Explain forward propagation.
5.  Explain backpropagation.

------------------------------------------------------------------------

# Lesson 5 --- Training vs Inference

## Training

Training is the process in which an algorithm uses examples to adjust
model parameters so the model learns patterns.

For house-price prediction, training examples may contain house features
and known selling prices.

## Inference

Inference is using a trained model to produce an output for new input
data.

-   Training: the model learns from houses with known prices.
-   Inference: the model receives details of a new house and predicts
    its price.

  Training                        Inference
  ------------------------------- -------------------------------------
  Learns from training examples   Uses a trained model
  Adjusts model parameters        Normally does not update parameters
  Produces a trained model        Produces predictions

``` js
// Manually specified rule — not training.
const pricePerSquareFoot = 200;

function predict(area) {
  return area * pricePerSquareFoot;
}

console.log(predict(1800)); // 360000
```

This demonstrates prediction, not training. The value `200` was manually
supplied.

### Practice

1.  Explain training.
2.  Explain inference.
3.  Which process runs when a user submits new house details to a
    deployed model?
4.  Why is a manually written formula not automatically an ML model?

------------------------------------------------------------------------

# Lesson 6 --- Dataset, Features, and Labels

## Dataset

A dataset is a collection of examples or records. In a table, each row
often represents one example and each column represents a variable.

## Features

Features are input variables used by a model to make a prediction. House
features could include area, bedrooms, age, and encoded location.

## Labels

In supervised learning, a label is the known target answer the model is
trained to predict. For house-price prediction, price is the label.

## X and y

-   `X` commonly represents input features.
-   `y` commonly represents target labels.

``` js
const houses = [
  { area: 1000, bedrooms: 2, price: 200000 },
  { area: 1500, bedrooms: 3, price: 300000 },
  { area: 2000, bedrooms: 4, price: 400000 }
];

const X = houses.map(house => [house.area, house.bedrooms]);
const y = houses.map(house => house.price);

console.log("X:", X);
console.log("y:", y);
```

Expected structure:

``` text
X:
[
  [1000, 2],
  [1500, 3],
  [2000, 4]
]

y:
[200000, 300000, 400000]
```

During supervised training, features and known labels are provided.
During inference, features for a new example are supplied; its label is
unknown because that is what the model must predict.

### Practice

Create a customer dataset with age, monthly spending, number of
purchases, and subscription status. Extract the first three fields into
`X` and subscription status into `y`. Explain why subscription status is
the label.

------------------------------------------------------------------------

# Lesson 7 --- Model Parameters and Weights

## Parameters

Parameters are values learned during training. In neural networks,
weights and biases are common parameters.

A weight controls how strongly an input contributes to a calculation. A
bias is an additional value added to the weighted sum.

``` js
function calculateNeuron(input, weight, bias) {
  return input * weight + bias;
}

console.log(calculateNeuron(10, 2, 3)); // 23
```

Calculation: `(10 × 2) + 3 = 23`.

## Parameters vs hyperparameters

  Parameters                Hyperparameters
  ------------------------- -------------------------------------
  Learned during training   Set as training/model configuration
  Weights                   Learning rate
  Biases                    Number of epochs
  Other learned values      Batch size, architecture choices

-   **Learning rate:** Controls the size of parameter updates.
-   **Epoch:** One complete pass through the training dataset.
-   **Batch size:** Number of examples processed in a batch.
-   **Number of layers:** Model architecture choice.

## Loss and optimization

A loss function measures how wrong predictions are according to a chosen
objective. Training attempts to find parameters that reduce loss.
Gradient descent is one optimization method used to update parameters
based on gradients.

### Practice

1.  Identify the weight and bias in `input * weight + bias`.
2.  Why is a weight a parameter?
3.  Give two hyperparameter examples.
4.  What is the purpose of a loss function?

------------------------------------------------------------------------

# Lesson 8 --- Overfitting and Underfitting

## Underfitting

Underfitting occurs when a model is too simple or has not learned enough
to capture important patterns. It performs poorly on training data and
unseen data.

## Overfitting

Overfitting occurs when a model learns training examples too
specifically, including noise or accidental details. It performs well on
training data but poorly on unseen data.

## Generalization

Generalization is a model's ability to perform well on new examples it
did not train on. The goal is to learn patterns, not merely memorize
records.

## Dataset splits

-   **Training set:** Used to fit model parameters.
-   **Validation set:** Used during development to compare models and
    tune choices.
-   **Test set:** Reserved for final evaluation on data not used for
    training or model selection.

An 80/20 train/test split is a common introductory example, not a
universal rule.

## Ways to reduce overfitting

-   Collect more representative and diverse data.
-   Use regularization.
-   Choose suitable model complexity.
-   Use early stopping where appropriate.
-   Use data augmentation for suitable data.
-   Evaluate with validation and test data.

## Simplified illustration

``` js
const training = [
  { x: 1, y: 2 },
  { x: 2, y: 4 },
  { x: 3, y: 6 }
];

// Underfit: always predicts zero.
function underfitPrediction(x) {
  return 0;
}

// Captures the simple relationship in these examples.
function reasonablePrediction(x) {
  return 2 * x;
}

// Memorizes known examples; has no useful rule for unseen x.
function memorizedPrediction(x) {
  const record = training.find(item => item.x === x);
  return record ? record.y : 0;
}

console.log(reasonablePrediction(4)); // 8
console.log(memorizedPrediction(4));  // 0
```

These are deliberately simplistic functions, not model-training
algorithms.

## Mean Absolute Error (MAE)

MAE is the average absolute difference between actual and predicted
values.

`MAE = average(|actual - predicted|)`

``` js
function mae(actual, predicted) {
  if (actual.length !== predicted.length || actual.length === 0) {
    throw new Error("Arrays must have the same non-zero length");
  }

  const totalError = actual.reduce(
    (sum, value, index) => sum + Math.abs(value - predicted[index]),
    0
  );

  return totalError / actual.length;
}

console.log(mae([100, 200, 300], [110, 190, 310])); // 10
```

Lower MAE means predictions are closer on average, when comparing the
same target scale and evaluation set.

### Practice

1.  Define underfitting.
2.  Define overfitting.
3.  What is generalization?
4.  What is a test set for?
5.  Name three ways to reduce overfitting.

------------------------------------------------------------------------

# Lesson 9 --- Classification and Regression

## Regression

Regression predicts a numerical value: house price, revenue,
temperature, or delivery duration.

## Classification

Classification predicts a category: spam/not spam, fraud/legitimate, or
cat/dog.

-   **Binary classification:** Two possible classes.
-   **Multiclass classification:** More than two possible classes.

## Probabilities and thresholds

A classifier may produce a probability or score. A threshold can convert
it into a class decision.

``` js
const spamProbability = 0.9;
const threshold = 0.5;

const prediction =
  spamProbability >= threshold ? "Spam" : "Not spam";

console.log(prediction); // Spam
```

This is only a threshold demonstration. It does not train a classifier
or calculate probability from email content.

  Problem                    Task
  -------------------------- ---------------------------
  Predict house price        Regression
  Detect spam                Classification
  Predict monthly revenue    Regression
  Detect fraud               Classification
  Identify animal category   Multiclass classification

### Practice

Identify each as regression or classification: 1. Predict tomorrow's
temperature. 2. Identify whether a review is positive or negative. 3.
Predict annual customer spending. 4. Predict a product category. 5.
Predict delivery time in minutes.

------------------------------------------------------------------------

# Lesson 10 --- Basic Mathematics for AI, Part 1

Mathematics helps ML systems represent data, measure patterns, calculate
predictions, and evaluate error.

## Vectors

A vector is an ordered list of numbers. It can represent the features of
one record.

``` js
const house = [1500, 3, 10];
// area, bedrooms, age

console.log(house[0]); // 1500
```

## Matrices

A matrix is a rectangular arrangement of values in rows and columns. A
dataset's numerical features can be represented as a matrix.

``` js
const houses = [
  [1500, 3, 10],
  [2000, 4, 5],
  [1200, 2, 15]
];

console.log(houses[1][0]); // 2000
```

This matrix has 3 rows and 3 columns: a 3 × 3 matrix.

## Mean

Mean is the sum of values divided by the number of values.

``` js
const values = [10, 20, 30];

const mean =
  values.reduce((sum, value) => sum + value, 0) /
  values.length;

console.log(mean); // 20
```

## Median

Median is the middle value after sorting. For an even number of values,
it is the average of the two middle values.

``` js
function median(values) {
  if (values.length === 0) {
    throw new Error("Cannot calculate median of an empty array");
  }

  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[middle - 1] + sorted[middle]) / 2;
  }

  return sorted[middle];
}

console.log(median([10, 30, 20])); // 20
console.log(median([10, 20, 30, 40])); // 25
```

Median is less affected by extreme values than mean. For example, in
`[200000, 250000, 300000, 350000, 5000000]`, the unusually high value
pulls the mean upward.

## Probability

Probability measures how likely an event is, commonly from 0 to 1.

-   `0`: impossible.
-   `0.5`: 50%.
-   `1`: certain.

``` js
const probability = 0.75;
console.log(`${probability * 100}%`); // 75%
```

A model's predicted probability is an estimate, not a guarantee.

### Practice

1.  Create a vector with area, bedrooms, and house age.
2.  Create a matrix with three houses.
3.  Calculate the mean of `[100, 200, 300, 400]`.
4.  Calculate the median of `[10, 20, 30, 40, 50]`.
5.  Convert probability `0.75` into a percentage.

------------------------------------------------------------------------

# Lesson 11 --- Basic Mathematics for AI, Part 2

## Standard deviation

Standard deviation measures how spread out values are around their mean.

-   Values close to the mean have a smaller standard deviation.
-   Values spread farther from the mean have a larger standard
    deviation.

Population standard deviation steps: 1. Calculate the mean. 2. Calculate
each value's difference from the mean. 3. Square each difference. 4.
Average the squared differences to get population variance. 5. Take the
square root of variance.

``` js
const values = [10, 20, 30, 40, 50];

const mean =
  values.reduce((sum, value) => sum + value, 0) / values.length;

const variance =
  values.reduce((sum, value) => sum + (value - mean) ** 2, 0) /
  values.length;

const standardDeviation = Math.sqrt(variance);

console.log(standardDeviation); // about 14.142
```

This calculates population standard deviation. Sample standard deviation
uses `n - 1` rather than `n` in the variance denominator.

Standard deviation helps understand data distribution and is used in
some data-preprocessing techniques.

## Mathematical functions

A function maps an input to an output.

`f(x) = 2x + 5`

``` js
function f(x) {
  return 2 * x + 5;
}

console.log(f(10)); // 25
console.log(f(20)); // 45
```

A model can be viewed as a function that receives features and produces
a prediction.

## Derivatives

A derivative describes how quickly a function changes with respect to
its input.

For `f(x) = x²`, its derivative is `f'(x) = 2x`. At `x = 3`, the
derivative is 6.

Derivatives help determine how changing a model parameter affects loss.

## Loss

Loss is a numerical measure of how far predictions are from desired
answers according to a chosen loss function. Training attempts to find
parameters that reduce loss.

## Gradient descent

Gradient descent is an optimization algorithm used to reduce loss by
updating model parameters.

For one parameter:

`newWeight = oldWeight - learningRate * gradient`

-   **Weight:** Parameter being updated.
-   **Learning rate:** Controls update size.
-   **Gradient:** Derivative information indicating how loss changes
    with the parameter.
-   **Loss:** Error measure being minimized.

### JavaScript demonstration

Suppose `L(w) = (w - 5)²`. Its derivative is `dL/dw = 2(w - 5)`. The
minimum is at `w = 5`.

``` js
let weight = 0;
const learningRate = 0.1;

for (let step = 0; step < 20; step++) {
  const gradient = 2 * (weight - 5);
  weight = weight - learningRate * gradient;

  const loss = (weight - 5) ** 2;

  console.log({
    step: step + 1,
    weight: Number(weight.toFixed(4)),
    loss: Number(loss.toFixed(4))
  });
}
```

The weight moves toward 5 and the loss becomes smaller.

Learning-rate behavior: - Too small: learning can be very slow. -
Suitable: updates can approach a minimum steadily. - Too large: updates
may overshoot or diverge.

This is a one-parameter mathematical demonstration, not a full
neural-network training implementation.

### Practice

Create `gradient-descent.js`: 1. Start with `weight = 0`. 2. Set
`learningRate = 0.1`. 3. Use loss `(weight - 10) ** 2`. 4. Use
derivative `2 * (weight - 10)`. 5. Run 30 update steps. 6. Print weight
and loss after every step.

Observe whether weight moves closer to 10 and loss decreases.

------------------------------------------------------------------------

# Lesson 12 --- Phase Review and House-Price Mini-Project

## Project goal

Build a simple house-price prediction program in JavaScript using a
dataset, features, labels, a prediction function, and MAE evaluation.

**Important:** This is a data-derived, manually calculated rule. It is
not yet a genuine trained regression model. It does not learn weights
using a training algorithm or gradient descent. Building an actual
trained model is a Phase 2 goal.

## Step 1 --- Dataset

Create `house-price.js`:

``` js
const houses = [
  { area: 1000, price: 200000 },
  { area: 1500, price: 300000 },
  { area: 2000, price: 400000 },
  { area: 2500, price: 500000 },
  { area: 3000, price: 600000 }
];

console.log(houses);
```

Each object is one record. `area` is the feature and `price` is the
label.

## Step 2 --- Extract features and labels

``` js
const X = houses.map(house => house.area);
const y = houses.map(house => house.price);

console.log("Features:", X);
console.log("Labels:", y);
```

Expected output:

``` text
Features: [1000, 1500, 2000, 2500, 3000]
Labels: [200000, 300000, 400000, 500000, 600000]
```

## Step 3 --- Calculate average price per square foot

``` js
const pricePerSqFt = houses.map(
  house => house.price / house.area
);

const averagePricePerSqFt =
  pricePerSqFt.reduce((sum, value) => sum + value, 0) /
  pricePerSqFt.length;

console.log(averagePricePerSqFt); // 200
```

## Step 4 --- Predict a new house price

``` js
function predictHousePrice(area) {
  return area * averagePricePerSqFt;
}

console.log(predictHousePrice(2200)); // 440000
```

The result is 440,000 because the manually calculated average ratio is
200 per square foot.

## Step 5 --- Evaluate with MAE

``` js
const actualPrices = [200000, 300000, 400000];
const predictedPrices = [210000, 290000, 410000];

const errors = actualPrices.map(
  (actual, index) =>
    Math.abs(actual - predictedPrices[index])
);

const mae =
  errors.reduce((sum, error) => sum + error, 0) /
  errors.length;

console.log("MAE:", mae); // 10000
```

The absolute errors are 10,000, 10,000, and 10,000. Their average is
10,000.

MAE is the average absolute prediction error, expressed in the target's
units. Lower MAE means predictions are closer on average when comparing
the same target scale and evaluation set.

## Project workflow

1.  Collect house area and price data.
2.  Prepare data by extracting `X` and `y`.
3.  Analyze the data by calculating average price per square foot.
4.  Predict a new price using the manually calculated rule.
5.  Evaluate predictions using MAE.

## Final practical assignment

1.  Add at least five more house records.
2.  Write a function that predicts a price for a given area.
3.  Calculate MAE for actual and predicted prices.
4.  Explain regression vs classification.
5.  Explain training vs inference.
6.  Explain why this project is not yet a genuine trained ML model.

------------------------------------------------------------------------

# Complete Glossary

  -----------------------------------------------------------------------
  Term                                Definition
  ----------------------------------- -----------------------------------
  AI                                  Broad field of computer systems
                                      performing tasks associated with
                                      intelligence

  Machine Learning                    Methods that learn patterns from
                                      data

  Deep Learning                       ML methods based on multi-layer
                                      neural networks

  Generative AI                       AI systems that generate new
                                      content

  Dataset                             Collection of examples or records

  Record / example                    One item in a dataset

  Feature                             Input variable used for prediction

  Label                               Known target answer in supervised
                                      learning

  Algorithm                           Procedure used to solve a problem
                                      or learn from data

  Model                               System that produces outputs from
                                      inputs

  Training                            Process of learning from examples

  Inference                           Using a model to produce an output

  Prediction                          Output produced by a model

  Evaluation                          Measuring model performance

  Supervised learning                 Learning from labeled examples

  Unsupervised learning               Discovering patterns without
                                      supplied target labels

  Reinforcement learning              Learning through actions and reward
                                      feedback

  Regression                          Predicting a numerical value

  Classification                      Predicting a category

  Binary classification               Classification with two classes

  Multiclass classification           Classification with more than two
                                      classes

  Neural network                      Model made of connected
                                      computational units

  Neuron                              Computational unit in a neural
                                      network

  Weight                              Learned parameter controlling input
                                      contribution

  Bias                                Additional learned parameter

  Activation function                 Function applied to a neuron's
                                      result

  Forward propagation                 Computing an output through a
                                      network

  Backpropagation                     Calculating gradients used for
                                      parameter learning

  Parameter                           Value learned by a model during
                                      training

  Hyperparameter                      Configuration choice outside
                                      ordinary parameter learning

  Epoch                               One complete pass through the
                                      training dataset

  Batch size                          Number of examples processed in a
                                      training batch

  Loss                                Numerical measure of model error

  Gradient                            Derivative information used to
                                      guide parameter updates

  Gradient descent                    Optimization method for reducing
                                      loss

  Learning rate                       Controls the size of a gradient
                                      descent update

  Overfitting                         Learning training examples too
                                      specifically and generalizing
                                      poorly

  Underfitting                        Failing to learn important patterns

  Generalization                      Performance on new, unseen examples

  Training set                        Data used to fit model parameters

  Validation set                      Data used to tune and compare
                                      models during development

  Test set                            Data reserved for final evaluation

  Vector                              Ordered list of numbers

  Matrix                              Values arranged in rows and columns

  Mean                                Arithmetic average

  Median                              Middle value after sorting

  Variance                            Average squared distance from the
                                      mean for a population

  Standard deviation                  Square root of variance; measures
                                      spread

  Probability                         Numerical measure of likelihood

  Function                            Mapping from input to output

  Derivative                          Rate of change of a function

  MAE                                 Mean Absolute Error; average
                                      absolute difference between actual
                                      and predicted values
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# Phase 1 Revision Questions

1.  What is AI, and how is ML related to it?
2.  What is the difference between supervised and unsupervised learning?
3.  What are the parts of a simple artificial-neuron calculation?
4.  What is the difference between training and inference?
5.  What are features and labels?
6.  What is the difference between a parameter and a hyperparameter?
7.  What is overfitting, and how is it different from underfitting?
8.  Which task is regression, and which is classification?
9.  What is the difference between a vector and a matrix?
10. What do mean, median, and standard deviation describe?
11. What does a derivative tell us?
12. How does gradient descent reduce loss?
13. What does MAE measure?
14. Why is the house-price mini-project a manually calculated rule
    rather than a trained ML model?

------------------------------------------------------------------------

# Suggested Resources

-   [Node.js documentation](https://nodejs.org/docs/latest/api/)
-   [MDN JavaScript
    Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
-   [Google Machine Learning Crash
    Course](https://developers.google.com/machine-learning/crash-course)
-   [TensorFlow.js documentation](https://www.tensorflow.org/js)

# Phase 1 Completion Checklist

-   [ ] Explain AI, ML, Deep Learning, and Generative AI.
-   [ ] Describe the basic ML workflow.
-   [ ] Explain supervised, unsupervised, and reinforcement learning.
-   [ ] Explain neurons, inputs, weights, bias, and activation.
-   [ ] Distinguish forward propagation and backpropagation.
-   [ ] Distinguish training and inference.
-   [ ] Identify datasets, records, features, and labels.
-   [ ] Explain parameters and hyperparameters.
-   [ ] Explain overfitting, underfitting, and generalization.
-   [ ] Distinguish regression and classification.
-   [ ] Work with vectors and matrices in JavaScript.
-   [ ] Calculate mean, median, probability, and standard deviation.
-   [ ] Explain functions, derivatives, loss, and gradient descent.
-   [ ] Calculate MAE.
-   [ ] Complete the house-price mini-project.

# Next --- Phase 2: Machine Learning with JavaScript

Phase 2 moves from foundational concepts to building and training actual
Machine Learning models with JavaScript/Node.js.

Planned topics: 1. What makes an ML algorithm genuinely learn from data?
2. Data preparation and train/test splitting. 3. Regression in practice.
4. Classification in practice. 5. Model evaluation. 6. TensorFlow.js
fundamentals. 7. Building, training, testing, and using a real model.

The goal is to progress from manually written prediction rules to models
whose parameters are learned from data.
