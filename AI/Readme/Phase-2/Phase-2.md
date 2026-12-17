# Phase 2: Machine Learning with JavaScript

## Overview

**Goal:** Learn how machine learning models learn patterns from data,
evaluate predictions, and build practical ML applications using
JavaScript and Node.js.

This phase covered data preparation, supervised and unsupervised
learning algorithms, model evaluation, optimization, and two JavaScript
AI libraries:

-   JavaScript and Node.js
-   TypeScript fundamentals for structured data
-   TensorFlow.js
-   Transformers.js

> **Learning approach:** We used JavaScript throughout. Several
> algorithms were implemented from scratch to understand their
> mechanics. We also learned how production-oriented libraries can
> handle model training or pretrained-model inference.

------------------------------------------------------------------------

## Table of contents

1.  [How real machine learning
    works](#1-how-real-machine-learning-works)
2.  [Data preprocessing](#2-data-preprocessing)
3.  [Feature engineering](#3-feature-engineering)
4.  [Training, validation, and testing
    datasets](#4-training-validation-and-testing-datasets)
5.  [Model evaluation](#5-model-evaluation)
6.  [Classification evaluation](#6-classification-evaluation)
7.  [Linear regression](#7-linear-regression-with-javascript)
8.  [Logistic regression](#8-logistic-regression-with-javascript)
9.  [Decision trees](#9-decision-trees)
10. [Clustering with K-Means](#10-clustering-with-k-means)
11. [Model optimization](#11-model-optimization)
12. [Practical project: Spam email
    classifier](#12-practical-project-spam-email-classifier)
13. [TensorFlow.js](#13-tensorflowjs)
14. [Transformers.js](#14-transformersjs)
15. [TypeScript in ML applications](#15-typescript-in-ml-applications)
16. [Mini-project extensions](#16-mini-project-extensions)
17. [Key terminology](#17-key-terminology)
18. [Practice checklist](#18-practice-checklist)
19. [Resources](#19-resources)

------------------------------------------------------------------------

# 1. How real machine learning works

## Traditional programming vs machine learning

**Traditional programming:** A developer writes explicit rules. The
computer follows those rules to produce an output.

**Machine learning:** We provide examples and a learning algorithm. The
algorithm adjusts model parameters to learn patterns from the examples.

A simplified ML workflow:

1.  Collect data.
2.  Prepare and clean the data.
3.  Select useful features and labels.
4.  Split data into training, validation, and testing sets.
5.  Choose an algorithm and model.
6.  Train the model using training data.
7.  Tune choices using validation data.
8.  Evaluate final performance on unseen test data.
9.  Use the trained model for inference.

## Important terms

-   **Dataset:** A collection of examples or records.
-   **Feature:** An input variable used by a model.
-   **Label / target:** The correct output that a supervised model
    learns to predict.
-   **Algorithm:** The learning procedure used to fit a model.
-   **Model:** The result of training; it contains learned parameters or
    other learned structure.
-   **Training:** The process of learning from examples.
-   **Inference:** Using a trained model to make predictions on new
    inputs.
-   **Parameter:** A value learned by the model, such as a weight or
    bias.
-   **Loss:** A numerical measure of how wrong the model's predictions
    are.
-   **Epoch:** One complete pass through the training dataset.
-   **Learning rate:** A setting controlling the size of parameter
    updates during optimization.

## Linear model example

A simple linear model is:

\[ `\hat{y}`{=tex}=wx+b \]

-   (x): input feature
-   (`\hat{y}`{=tex}): predicted output
-   (w): learned weight
-   (b): learned bias

For a genuine training example, the model starts with initial
parameters, makes predictions, calculates loss and gradients, and
updates its parameters. This is different from manually writing a
prediction rule.

------------------------------------------------------------------------

# 2. Data preprocessing

**Data preprocessing** means cleaning and transforming raw data before
using it for machine learning.

Real datasets may contain missing values, duplicates, inconsistent text,
outliers, and features with very different numerical ranges.

## 2.1 Handling missing values

Common approaches:

-   Remove a record when the missing value makes it unusable.
-   Fill numerical values with a mean or median when appropriate.
-   Fill categories with a suitable value such as `"Unknown"`.
-   Use domain knowledge when a statistical replacement would be
    misleading.

Example: fill missing ages with the mean age.

``` javascript
const customers = [
  { id: 1, age: 25 },
  { id: 2, age: null },
  { id: 3, age: 35 }
];

const validAges = customers
  .filter(customer => customer.age !== null)
  .map(customer => customer.age);

const meanAge =
  validAges.reduce((sum, age) => sum + age, 0) /
  validAges.length;

const cleanedCustomers = customers.map(customer => ({
  ...customer,
  age: customer.age ?? meanAge
}));

console.log(cleanedCustomers);
```

For this dataset, the missing age is replaced with 30.

## 2.2 Removing duplicates

Duplicate records can distort learning. Use a reliable unique identifier
when available.

``` javascript
const records = [
  { id: 1, name: "Asha" },
  { id: 2, name: "Ravi" },
  { id: 1, name: "Asha" }
];

const uniqueRecords = [
  ...new Map(records.map(record => [record.id, record])).values()
];

console.log(uniqueRecords);
```

Choose a duplicate-handling policy carefully. The example keeps the last
record for each ID.

## 2.3 Outliers

An **outlier** is a value unusually far from the rest of the data.

Outliers may be caused by:

-   Data-entry errors
-   Measurement problems
-   Rare but valid events
-   Genuine unusual behavior

Do not automatically delete outliers. Inspect them and decide whether
they are invalid or meaningful.

## 2.4 Encoding categorical values

Machine learning algorithms often need numerical inputs.

**Label encoding** assigns an integer to each category. It is useful for
some categorical variables, but arbitrary numbers can accidentally imply
an order.

**One-hot encoding** creates a separate binary feature for each
category. It is often more appropriate for nominal categories.

Example:

  City           Chennai   Madurai   Coimbatore
  ------------ --------- --------- ------------
  Chennai              1         0            0
  Madurai              0         1            0
  Coimbatore           0         0            1

## 2.5 Feature scaling

Features can have very different ranges. For example, age may range from
18 to 70, while salary may range from thousands to millions.

Scaling can help optimization algorithms such as gradient descent.

### Min-Max normalization

\[ x'=`\frac{x-\min(x)}{\max(x)-\min(x)}`{=tex} \]

This usually maps values to the range 0 to 1.

``` javascript
function minMaxNormalize(value, min, max) {
  if (max === min) return 0;
  return (value - min) / (max - min);
}

console.log(minMaxNormalize(25, 18, 60));
```

### Standardization

\[ z=`\frac{x-\mu}{\sigma}`{=tex} \]

-   (`\mu`{=tex}): training-set mean
-   (`\sigma`{=tex}): training-set standard deviation

Standardization centers values around zero and scales them by their
standard deviation.

**Important: data leakage prevention.** Fit scaling values (minimum,
maximum, mean, standard deviation) using the training set only. Apply
those same fitted values to validation and test data. Do not calculate
them from the complete dataset before splitting.

------------------------------------------------------------------------

# 3. Feature engineering

**Feature engineering** means creating or transforming input features so
that a model can learn useful patterns more effectively.

Examples:

-   Calculate customer age from date of birth.
-   Calculate average order value from total spend and number of orders.
-   Calculate area per bedroom for house data.
-   Extract day of week or month from a date.
-   Combine existing variables when the combination is meaningful.

Example:

``` javascript
const customer = {
  totalSpend: 12000,
  numberOfOrders: 6
};

const averageOrderValue =
  customer.totalSpend / customer.numberOfOrders;

console.log(averageOrderValue); // 2000
```

Feature engineering uses domain knowledge. A newly created feature
should be relevant and should not accidentally reveal the target label.

------------------------------------------------------------------------

# 4. Training, validation, and testing datasets

A dataset is often split into separate subsets.

-   **Training set:** Used to learn model parameters.
-   **Validation set:** Used to compare models and tune hyperparameters.
-   **Test set:** Used for a final evaluation on data that was not used
    to train or tune the model.

A common illustrative split is 70% training, 15% validation, and 15%
testing. An 80/20 training/testing split is also common. These are
guidelines, not fixed rules.

## Why keep test data separate?

The goal is to estimate how well the model performs on new, unseen
examples. If test records influence training or tuning, the evaluation
can become overly optimistic.

## Simple JavaScript split

``` javascript
const data = [
  { area: 1000, price: 1000000 },
  { area: 1200, price: 1200000 },
  { area: 1500, price: 1500000 },
  { area: 1800, price: 1800000 },
  { area: 2000, price: 2000000 }
];

function trainTestSplit(records, testRatio = 0.2) {
  const shuffled = [...records];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const testSize = Math.ceil(shuffled.length * testRatio);

  return {
    test: shuffled.slice(0, testSize),
    train: shuffled.slice(testSize)
  };
}

const { train, test } = trainTestSplit(data);

console.log("Training records:", train.length);
console.log("Testing records:", test.length);
```

For reproducible experiments, use a seeded random-number generator or a
library split function with a fixed random seed. For classification,
consider a stratified split so class proportions remain reasonably
similar.

## Data leakage

**Data leakage** happens when information that would not legitimately be
available at prediction time influences training or evaluation.

Examples:

-   Scaling the full dataset before splitting.
-   Using test labels to tune model choices.
-   Including a feature that directly reveals the target.
-   Accidentally including future information when predicting the past.

------------------------------------------------------------------------

# 5. Model evaluation

Model evaluation measures how well a trained model performs on data it
did not train on.

For regression, common metrics include MAE, MSE, and RMSE.

## 5.1 Mean Absolute Error (MAE)

\[
MAE=`\frac{1}{n}`{=tex}`\sum`{=tex}\_{i=1}\^{n}\|y_i-`\hat{y}`{=tex}\_i\|
\]

MAE is the average absolute difference between actual and predicted
values.

## 5.2 Mean Squared Error (MSE)

\[
MSE=`\frac{1}{n}`{=tex}`\sum`{=tex}\_{i=1}\^{n}(y_i-`\hat{y}`{=tex}\_i)\^2
\]

MSE squares each error, so larger errors receive a stronger penalty.

## 5.3 Root Mean Squared Error (RMSE)

\[ RMSE=`\sqrt{MSE}`{=tex} \]

RMSE is in the same unit as the target variable.

### JavaScript implementation

``` javascript
function regressionMetrics(actual, predicted) {
  const n = actual.length;

  if (n === 0 || n !== predicted.length) {
    throw new Error("Arrays must have the same non-zero length");
  }

  let absoluteError = 0;
  let squaredError = 0;

  for (let i = 0; i < n; i++) {
    const error = actual[i] - predicted[i];

    absoluteError += Math.abs(error);
    squaredError += error ** 2;
  }

  const mae = absoluteError / n;
  const mse = squaredError / n;
  const rmse = Math.sqrt(mse);

  return { mae, mse, rmse };
}

const actual = [100, 200, 300];
const predicted = [110, 190, 320];

console.log(regressionMetrics(actual, predicted));
```

Expected values (approximately):

-   MAE = 13.33
-   MSE = 200
-   RMSE = 14.14

For the same dataset and target scale, lower error values generally
indicate better predictions. Metrics should be interpreted in context
and compared on the same evaluation data.

------------------------------------------------------------------------

# 6. Classification evaluation

Classification predicts categories such as spam/not spam, fraud/not
fraud, or pass/fail.

## 6.1 Confusion matrix

A confusion matrix compares actual classes with predicted classes.

For binary classification:

                       Predicted positive    Predicted negative
  ----------------- --------------------- ---------------------
  Actual positive      True Positive (TP)   False Negative (FN)
  Actual negative     False Positive (FP)    True Negative (TN)

Definitions:

-   **TP:** Positive example correctly predicted as positive.
-   **TN:** Negative example correctly predicted as negative.
-   **FP:** Negative example incorrectly predicted as positive.
-   **FN:** Positive example incorrectly predicted as negative.

## 6.2 Accuracy

\[ Accuracy=`\frac{TP+TN}{TP+TN+FP+FN}`{=tex} \]

Accuracy is the fraction of all predictions that are correct.

## 6.3 Precision

\[ Precision=`\frac{TP}{TP+FP}`{=tex} \]

Precision answers: Of all examples predicted positive, how many were
actually positive?

## 6.4 Recall

\[ Recall=`\frac{TP}{TP+FN}`{=tex} \]

Recall answers: Of all actual positive examples, how many did the model
find?

### JavaScript implementation

``` javascript
function classificationMetrics(actual, predicted) {
  if (actual.length !== predicted.length || actual.length === 0) {
    throw new Error("Arrays must have the same non-zero length");
  }

  let tp = 0;
  let tn = 0;
  let fp = 0;
  let fn = 0;

  for (let i = 0; i < actual.length; i++) {
    if (actual[i] === 1 && predicted[i] === 1) tp++;
    else if (actual[i] === 0 && predicted[i] === 0) tn++;
    else if (actual[i] === 0 && predicted[i] === 1) fp++;
    else if (actual[i] === 1 && predicted[i] === 0) fn++;
  }

  const total = actual.length;

  return {
    tp,
    tn,
    fp,
    fn,
    accuracy: (tp + tn) / total,
    precision: tp + fp === 0 ? 0 : tp / (tp + fp),
    recall: tp + fn === 0 ? 0 : tp / (tp + fn)
  };
}

const actual = [1, 1, 1, 0, 0, 0];
const predicted = [1, 0, 1, 0, 1, 0];

console.log(classificationMetrics(actual, predicted));
```

## Why accuracy can be misleading

Imagine a fraud dataset with 99% normal transactions and 1% fraud. A
model that predicts every transaction as normal can achieve 99% accuracy
while detecting zero fraud cases.

For imbalanced datasets, inspect precision, recall, the confusion
matrix, and possibly F1 score and precision-recall curves. Choose
metrics based on the cost of false positives and false negatives.

------------------------------------------------------------------------

# 7. Linear regression with JavaScript

**Linear Regression** is a supervised learning algorithm used to predict
a numerical value.

Examples:

-   House price prediction
-   Sales forecasting
-   Student marks prediction
-   Temperature prediction

## Model equation

\[ `\hat{y}`{=tex}=wx+b \]

The model learns:

-   Weight (w): controls the slope or contribution of the input.
-   Bias (b): controls the intercept.

## Gradient descent training

For a simple linear model with mean squared error, one possible training
loop calculates predictions, errors, gradients, and updates parameters.

``` javascript
const X = [1, 2, 3, 4, 5];
const y = [2, 4, 6, 8, 10];

let weight = 0;
let bias = 0;

const learningRate = 0.01;
const epochs = 1000;

for (let epoch = 0; epoch < epochs; epoch++) {
  let weightGradient = 0;
  let biasGradient = 0;

  for (let i = 0; i < X.length; i++) {
    const prediction = weight * X[i] + bias;
    const error = prediction - y[i];

    weightGradient += (2 / X.length) * error * X[i];
    biasGradient += (2 / X.length) * error;
  }

  weight -= learningRate * weightGradient;
  bias -= learningRate * biasGradient;
}

function predict(x) {
  return weight * x + bias;
}

console.log({ weight, bias });
console.log("Prediction for 6:", predict(6));
```

The learned weight should approach 2, bias should approach 0, and the
prediction for input 6 should approach 12.

This is a genuine simple linear regression training loop using gradient
descent. The learning rate and data scale affect whether training
converges.

## Multiple linear regression

With multiple input features, a linear model can be represented as:

\[ `\hat{y}`{=tex}=w_1x_1+w_2x_2+`\dots`{=tex}+w_nx_n+b \]

For house prices, features might include area, number of bedrooms, age,
and location encoding.

------------------------------------------------------------------------

# 8. Logistic regression with JavaScript

Despite its name, **Logistic Regression** is commonly used for
classification.

It estimates a probability, often for a binary class.

## Sigmoid function

\[ `\sigma`{=tex}(z)=`\frac{1}{1+e^{-z}}`{=tex} \]

The sigmoid maps a real-valued input to a value between 0 and 1.

``` javascript
function sigmoid(z) {
  return 1 / (1 + Math.exp(-z));
}

console.log(sigmoid(0)); // 0.5
console.log(sigmoid(2)); // approximately 0.881
```

## Classification threshold

A threshold converts probability into a class.

``` javascript
function classify(probability, threshold = 0.5) {
  return probability >= threshold ? 1 : 0;
}

console.log(classify(0.8)); // 1
console.log(classify(0.3)); // 0
```

The threshold can be changed depending on the desired precision/recall
trade-off.

## Training concept

For one feature:

1.  Calculate (z=wx+b).
2.  Apply sigmoid to obtain a probability.
3.  Compare the probability with the true binary label using binary
    cross-entropy loss.
4.  Calculate gradients.
5.  Update weight and bias with gradient descent.
6.  Repeat for the training data over multiple epochs.

For the sigmoid + binary cross-entropy combination, the per-example
gradients have the form:

\[ `\frac{\partial L}{\partial w}`{=tex}=(p-y)x \]

\[ `\frac{\partial L}{\partial b}`{=tex}=p-y \]

where (p) is predicted probability and (y) is the true label.

Logistic regression learns a decision boundary from labeled examples; it
is not merely a manually written `if` condition.

------------------------------------------------------------------------

# 9. Decision trees

A **Decision Tree** is a supervised learning algorithm that can be used
for classification and regression.

It learns a sequence of feature-based questions that divide data into
smaller groups.

## Tree terminology

-   **Root node:** The first node or starting point.
-   **Decision node:** A node that tests a condition.
-   **Branch:** The outcome of a decision.
-   **Leaf node:** A final prediction.
-   **Split:** Dividing a group based on a feature and condition.
-   **Depth:** The number of levels in the tree.

Illustrative example:

``` text
             Study hours >= 3?
                /       \
              No         Yes
              /           \
          Fail           Pass
```

This diagram is a manually illustrated rule, not a trained tree.

## Gini impurity

Gini impurity measures how mixed the classes are in a group.

\[ Gini=1-`\sum`{=tex}\_{i=1}^{C}p_i^2 \]

-   (p_i): fraction of examples in class (i)
-   A pure group has Gini = 0.
-   A binary group with equal proportions has Gini = 0.5.

``` javascript
function giniImpurity(labels) {
  if (labels.length === 0) return 0;

  const counts = {};

  for (const label of labels) {
    counts[label] = (counts[label] || 0) + 1;
  }

  let sumSquares = 0;

  for (const count of Object.values(counts)) {
    const probability = count / labels.length;
    sumSquares += probability ** 2;
  }

  return 1 - sumSquares;
}

console.log(giniImpurity(["pass", "pass", "fail", "fail"]));
// 0.5

console.log(giniImpurity(["pass", "pass", "pass"]));
// 0
```

A tree can evaluate candidate splits using weighted impurity. A useful
split reduces impurity in the resulting groups.

## Preventing decision-tree overfitting

Common controls include:

-   Maximum tree depth
-   Minimum samples required to split a node
-   Minimum samples in a leaf
-   Pruning

A manually coded condition can demonstrate how a tree prediction works,
but it is not a trained decision tree unless the split structure is
learned from data.

------------------------------------------------------------------------

# 10. Clustering with K-Means

**Clustering** is an unsupervised learning task. It groups similar
examples without requiring known class labels.

Example: group customers by monthly purchase count and spending.

## K-Means terminology

-   **K:** Number of clusters requested.
-   **Centroid:** Center of a cluster.
-   **Distance:** Measure of how far a data point is from a centroid.
-   **Assignment:** Assigning a point to its nearest centroid.
-   **Iteration:** Repeating assignment and centroid updates.
-   **Convergence:** The cluster centers or assignments stop changing
    significantly.

## K-Means algorithm

1.  Choose K.
2.  Initialize K centroids.
3.  Assign each point to its nearest centroid.
4.  Recalculate each centroid as the mean of its assigned points.
5.  Repeat assignment and update steps until convergence or a maximum
    iteration count.

For two-dimensional points, Euclidean distance is:

\[ d=`\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`{=tex} \]

## One-dimensional JavaScript implementation

``` javascript
const data = [
  [1000],
  [1200],
  [1500],
  [8000],
  [8500],
  [9000]
];

let centroids = [[1000], [9000]];

function distance(a, b) {
  return Math.abs(a[0] - b[0]);
}

function assignClusters(points, centers) {
  return points.map(point => {
    let bestCluster = 0;
    let minDistance = Infinity;

    centers.forEach((center, index) => {
      const currentDistance = distance(point, center);

      if (currentDistance < minDistance) {
        minDistance = currentDistance;
        bestCluster = index;
      }
    });

    return bestCluster;
  });
}

function updateCentroids(points, assignments, centers) {
  return centers.map((oldCenter, cluster) => {
    const clusterPoints = points.filter(
      (_, index) => assignments[index] === cluster
    );

    if (clusterPoints.length === 0) {
      return oldCenter;
    }

    const mean =
      clusterPoints.reduce((sum, point) => sum + point[0], 0) /
      clusterPoints.length;

    return [mean];
  });
}

for (let iteration = 0; iteration < 10; iteration++) {
  const assignments = assignClusters(data, centroids);
  const updated = updateCentroids(data, assignments, centroids);

  const converged = updated.every(
    (center, index) => center[0] === centroids[index][0]
  );

  centroids = updated;

  if (converged) break;
}

console.log("Centroids:", centroids);
console.log("Assignments:", assignClusters(data, centroids));
```

Expected centers are approximately:

-   Cluster 0: 1233.33
-   Cluster 1: 8500

Expected assignments: `[0, 0, 0, 1, 1, 1]`.

This is a genuine small K-Means implementation for one-dimensional data.
It handles empty clusters by retaining the old centroid. More robust
implementations should use better initialization, a convergence
tolerance, a maximum iteration count, and an explicit strategy for empty
clusters.

## K-Means limitations

-   K must be selected beforehand.
-   Results can depend on initial centroids.
-   Outliers can move centroids.
-   Feature scaling matters when features use different units.
-   K-Means is not suitable for every cluster shape or data
    distribution.

------------------------------------------------------------------------

# 11. Model optimization

**Model optimization** means improving the learning process and model
performance.

Topics covered:

## 11.1 Learning rate

Controls the size of parameter updates during gradient descent.

\[ w\_{new}=w\_{old}-`\alpha `{=tex}`\times `{=tex}gradient \]

-   Too small: training may be slow.
-   Too large: updates may overshoot and fail to converge.
-   Suitable: updates can move toward a useful minimum.

Gradient descent demonstration:

``` javascript
let weight = 0;
const target = 5;
const learningRate = 0.1;

for (let epoch = 0; epoch < 10; epoch++) {
  const gradient = 2 * (weight - target);
  weight -= learningRate * gradient;

  console.log({
    epoch: epoch + 1,
    weight
  });
}
```

This minimizes the illustrative loss (L(w)=(w-5)\^2).

## 11.2 Epochs

One epoch is one complete pass through the training dataset.

Too few epochs can cause underfitting. Too many epochs can contribute to
overfitting.

## 11.3 Batch size

Batch size is the number of examples used for one parameter update.

-   **Batch Gradient Descent:** Uses the entire training dataset for
    each update.
-   **Stochastic Gradient Descent:** Uses one example per update.
-   **Mini-batch Gradient Descent:** Uses a small batch of examples per
    update.

Mini-batch training is common in modern neural networks.

## 11.4 Regularization

Regularization discourages unnecessarily complex parameter values and
can help reduce overfitting.

L2 regularization adds a squared-weight penalty:

\[ Loss=OriginalLoss+`\lambda`{=tex}`\sum`{=tex}\_i w_i\^2 \]

Here, (`\lambda`{=tex}) controls the penalty strength.

## 11.5 Early stopping

Early stopping monitors validation performance and stops training when
it stops improving.

For example, training loss may continue to decrease while validation
loss begins to increase. This can indicate overfitting.

## 11.6 Feature scaling

Scaling features can improve optimization, especially when numerical
features have very different ranges. Fit scaling parameters on training
data only.

------------------------------------------------------------------------

# 12. Practical project: Spam email classifier

We explored a spam classifier using **Multinomial Naive Bayes**
implemented in JavaScript.

The task is supervised binary classification:

-   `spam`: unwanted email
-   `ham`: normal email

## 12.1 Dataset

``` javascript
const emails = [
  { text: "free prize now", label: "spam" },
  { text: "claim free money", label: "spam" },
  { text: "win cash prize", label: "spam" },
  { text: "meeting tomorrow", label: "ham" },
  { text: "project meeting today", label: "ham" },
  { text: "send project report", label: "ham" }
];
```

Each record contains:

-   `text`: input text
-   `label`: expected class

This tiny dataset is for learning only. It is not sufficient for a
reliable production spam filter.

## 12.2 Text preprocessing

We converted text to lowercase, removed punctuation, trimmed whitespace,
and split the text into tokens.

``` javascript
function preprocessText(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .trim()
    .split(/\s+/);
}

console.log(preprocessText("WIN A FREE PRIZE!!!"));
// ["win", "a", "free", "prize"]
```

A production tokenizer should also consider Unicode, email addresses,
URLs, HTML, punctuation, and language-specific text.

## 12.3 Bag of Words

Bag of Words converts text into numerical word-count features.

Example vocabulary:

``` javascript
const vocabulary = [
  "free",
  "prize",
  "now",
  "meeting",
  "tomorrow"
];
```

For the email `"free prize now"`, the vector is:

``` javascript
[1, 1, 1, 0, 0]
```

Each position corresponds to one vocabulary word. The number indicates
how often that word appears.

The vocabulary must be built from training text only, then reused for
validation, test, and inference data. Unknown words are ignored by a
fixed-vocabulary model.

## 12.4 Naive Bayes training

The training process counts:

-   Emails in each class.
-   Word occurrences in each class.
-   Total word count in each class.
-   Vocabulary size.

Illustrative training implementation:

``` javascript
function trainNaiveBayes(emails, preprocessText) {
  const model = {
    spam: { emailCount: 0, wordCounts: {}, totalWords: 0 },
    ham: { emailCount: 0, wordCounts: {}, totalWords: 0 },
    vocabulary: new Set()
  };

  for (const email of emails) {
    const label = email.label;
    const words = preprocessText(email.text);

    model[label].emailCount++;

    for (const word of words) {
      model.vocabulary.add(word);

      model[label].wordCounts[word] =
        (model[label].wordCounts[word] || 0) + 1;

      model[label].totalWords++;
    }
  }

  return model;
}
```

## 12.5 Laplace smoothing

Without smoothing, a word not seen in a class would have probability
zero. This could make the entire class probability zero when combining
word probabilities.

Laplace smoothing adds one to each word count:

\[ P(word\|class)= `\frac{count(word,class)+1}`{=tex}
{totalWords(class)+V} \]

where (V) is the vocabulary size.

``` javascript
function wordProbability(word, classData, vocabularySize) {
  const count = classData.wordCounts[word] || 0;

  return (count + 1) /
    (classData.totalWords + vocabularySize);
}
```

## 12.6 Prediction with log probabilities

Naive Bayes combines a class prior and word likelihoods. We used
logarithms to avoid numerical underflow from multiplying many small
probabilities.

``` javascript
function predictEmail(text, model, preprocessText) {
  const words = preprocessText(text);
  const vocabularySize = model.vocabulary.size;

  const totalEmails =
    model.spam.emailCount + model.ham.emailCount;

  const scores = {};

  for (const label of ["spam", "ham"]) {
    const classData = model[label];

    let score = Math.log(
      classData.emailCount / totalEmails
    );

    for (const word of words) {
      const probability = wordProbability(
        word,
        classData,
        vocabularySize
      );

      score += Math.log(probability);
    }

    scores[label] = score;
  }

  return {
    prediction: scores.spam > scores.ham ? "spam" : "ham",
    scores
  };
}
```

This implementation uses a multinomial word-count model with Laplace
smoothing. It is an educational implementation and should be tested
carefully before real use.

## 12.7 Project workflow

``` text
spam-email-classifier/
├── data/
│   └── emails.js
├── src/
│   ├── preprocess.js
│   ├── train.js
│   ├── predict.js
│   └── index.js
└── package.json
```

Run the project with Node.js:

``` bash
node src/index.js
```

## 12.8 Improvements identified

The learning implementation can be improved by:

1.  Collecting a larger and more representative dataset.
2.  Splitting data into training, validation, and testing sets.
3.  Building the vocabulary from training data only.
4.  Evaluating with accuracy, precision, recall, and a confusion matrix.
5.  Handling class imbalance.
6.  Testing unseen email patterns.
7.  Considering a more advanced text model for context-aware
    classification.

------------------------------------------------------------------------

# 13. TensorFlow.js

**TensorFlow.js** is a JavaScript library for building, training, and
running machine learning models.

It supports:

-   Creating neural networks.
-   Training custom models.
-   Loading compatible pretrained models.
-   Making predictions.
-   Running in Node.js and browsers.

## 13.1 Installation

For Node.js:

``` bash
npm init -y
npm install @tensorflow/tfjs-node
```

The Node.js package uses a native TensorFlow backend. Installation
depends on operating-system and runtime compatibility.

## 13.2 Linear regression with TensorFlow.js

We practiced a neural-network-based linear regression example to predict
student marks from study hours.

``` javascript
const tf = require("@tensorflow/tfjs-node");

async function main() {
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

  const model = tf.sequential();

  model.add(tf.layers.dense({
    units: 1,
    inputShape: [1]
  }));

  model.compile({
    optimizer: tf.train.sgd(0.01),
    loss: "meanSquaredError"
  });

  await model.fit(inputs, outputs, {
    epochs: 200
  });

  const input = tf.tensor2d([[6]]);
  const prediction = model.predict(input);

  prediction.print();

  inputs.dispose();
  outputs.dispose();
  input.dispose();
  prediction.dispose();
  model.dispose();
}

main();
```

The model should predict a value close to 95 for six study hours. The
result can vary because of random initialization and finite training.

## 13.3 Important TensorFlow.js APIs

  API                   Purpose
  --------------------- ------------------------------------
  `tf.tensor2d()`       Creates a two-dimensional tensor
  `tf.sequential()`     Creates a sequential model
  `tf.layers.dense()`   Adds a fully connected layer
  `model.compile()`     Configures optimizer and loss
  `model.fit()`         Trains the model
  `model.predict()`     Runs inference
  `dispose()`           Releases tensor or model resources

**Key distinction:** In our earlier linear regression lesson, we
implemented gradient descent ourselves. Here, TensorFlow.js performs the
training calculations through its optimizer and model APIs.

------------------------------------------------------------------------

# 14. Transformers.js

**Transformers.js** is a JavaScript library for running pretrained
Transformer models.

It supports tasks such as:

-   Sentiment analysis
-   Text classification
-   Text summarization
-   Question answering
-   Text generation
-   Translation
-   Embeddings
-   Image and audio tasks supported by compatible models

It uses ONNX Runtime to run compatible models in JavaScript
environments.

## 14.1 Installation

``` bash
npm init -y
npm pkg set type=module
npm install @huggingface/transformers
```

Use a supported Node.js version; the current documentation recommends
Node.js 20 or later.

## 14.2 Sentiment analysis example

``` javascript
import { pipeline } from "@huggingface/transformers";

async function main() {
  const classifier = await pipeline("sentiment-analysis");

  const text =
    "I really love learning artificial intelligence!";

  const result = await classifier(text);

  console.log(result);
}

main();
```

The pipeline loads a compatible pretrained sentiment model and runs
inference.

An illustrative output:

``` javascript
[
  {
    label: "POSITIVE",
    score: 0.9998
  }
]
```

Actual model output and score may differ.

## 14.3 Classify multiple sentences

``` javascript
import { pipeline } from "@huggingface/transformers";

async function main() {
  const classifier = await pipeline("sentiment-analysis");

  const sentences = [
    "This product is excellent",
    "I hate this service",
    "The experience was amazing",
    "The application is very slow"
  ];

  const results = await classifier(sentences);

  console.log(results);
}

main();
```

## 14.4 Pretrained inference vs training

-   **Pretrained model:** A model that has already learned from a
    training dataset.
-   **Inference:** Providing new input to the pretrained model and
    obtaining its output.
-   **Fine-tuning:** Further training a pretrained model on a
    task-specific dataset.

A sentiment-analysis model does not automatically become a spam
classifier. Spam detection requires a model trained or fine-tuned for
spam classification.

## 14.5 TensorFlow.js vs Transformers.js

  -----------------------------------------------------------------------
  Area                    TensorFlow.js           Transformers.js
  ----------------------- ----------------------- -----------------------
  Main purpose            Build and train ML      Run pretrained
                          models                  Transformer models

  Custom neural-network   Yes                     Not its primary
  training                                        workflow

  Pretrained model        Supported               Core use case
  inference                                       

  Numerical prediction    Yes                     Possible with suitable
                                                  models/tasks

  Text classification     Yes, with suitable      Yes
                          model                   

  Node.js                 Yes                     Yes

  Browser                 Yes                     Yes
  -----------------------------------------------------------------------

Use TensorFlow.js when you want to build and train a custom neural
network. Use Transformers.js when you want to run a compatible
pretrained Transformer model.

------------------------------------------------------------------------

# 15. TypeScript in ML applications

TypeScript adds static types to JavaScript. It helps describe dataset
records, function inputs, and outputs.

Example:

``` typescript
interface Student {
  studyHours: number;
  marks: number;
}

const students: Student[] = [
  { studyHours: 1, marks: 20 },
  { studyHours: 2, marks: 35 },
  { studyHours: 3, marks: 50 }
];

function calculateAverage(students: Student[]): number {
  const total = students.reduce(
    (sum, student) => sum + student.marks,
    0
  );

  return total / students.length;
}

console.log(calculateAverage(students));
```

TypeScript is useful for larger ML applications where data structures
and model interfaces need to remain consistent.

------------------------------------------------------------------------

# 16. Mini-project extensions

The Phase 2 roadmap included three practical projects.

## Project 1: Spam email classifier

**Concepts practiced:**

-   Supervised classification
-   Text preprocessing
-   Bag of Words
-   Vocabulary and feature vectors
-   Multinomial Naive Bayes
-   Word counts and class probabilities
-   Laplace smoothing
-   Log probabilities
-   Inference

**Implemented as a learning prototype:** A small Naive Bayes classifier
in JavaScript.

**Further work:** Add a larger dataset, proper train/test evaluation,
precision and recall, and a spam-specific pretrained model comparison.

## Project 2: Customer churn prediction

**Goal:** Predict whether a customer may stop using a service.

Potential features:

-   Customer tenure
-   Monthly charges
-   Number of support requests
-   Contract type
-   Payment history
-   Recent usage

Target label:

-   `1`: Customer churned
-   `0`: Customer stayed

Possible workflow:

1.  Clean customer records.
2.  Encode categorical features.
3.  Scale numerical features where appropriate.
4.  Split data into training, validation, and testing sets.
5.  Train a classification model such as logistic regression or a
    decision tree.
6.  Evaluate accuracy, precision, recall, and confusion matrix.
7.  Analyze false negatives and false positives.

**Status:** The problem, relevant features, and algorithms were studied.
A complete churn application was not implemented in this phase.

## Project 3: Movie recommendation prototype

**Goal:** Recommend movies based on user preferences or similarities.

Potential data:

-   User ID
-   Movie ID
-   Genre
-   Rating
-   Watch history

Possible approaches:

-   Content-based recommendations using movie features.
-   User or item similarity.
-   Clustering users with similar behavior.
-   Collaborative filtering using user-item interactions.

**Status:** Recommendation concepts and clustering foundations were
studied. A complete recommendation application was not implemented in
this phase.

------------------------------------------------------------------------

# 17. Key terminology

  -----------------------------------------------------------------------
  Term                                Meaning
  ----------------------------------- -----------------------------------
  Preprocessing                       Cleaning and transforming raw data

  Feature engineering                 Creating useful input variables

  Training set                        Data used to learn model parameters

  Validation set                      Data used for model selection and
                                      tuning

  Test set                            Unseen data used for final
                                      evaluation

  Data leakage                        Improper use of information that
                                      should not influence training

  Regression                          Predicting numerical values

  Classification                      Predicting categories

  Clustering                          Grouping similar data without
                                      labels

  Weight                              Learned parameter controlling an
                                      input's contribution

  Bias                                Learned intercept parameter

  Loss                                Measure of prediction error

  Gradient descent                    Optimization method that updates
                                      parameters using gradients

  Epoch                               One pass through the training
                                      dataset

  Learning rate                       Controls the size of parameter
                                      updates

  Batch size                          Number of examples used per update

  Confusion matrix                    Table comparing actual and
                                      predicted classes

  Precision                           Fraction of predicted positives
                                      that are correct

  Recall                              Fraction of actual positives
                                      correctly identified

  MAE                                 Mean absolute prediction error

  MSE                                 Mean squared prediction error

  RMSE                                Square root of mean squared error

  Gini impurity                       Measure of class mixture in a
                                      decision-tree node

  Centroid                            Center of a K-Means cluster

  Regularization                      Penalty used to discourage overly
                                      complex models

  Early stopping                      Stop training when validation
                                      performance stops improving

  Tensor                              Multi-dimensional numerical data
                                      structure

  Pretrained model                    Model already trained on a dataset

  Inference                           Using a model to produce
                                      predictions

  Fine-tuning                         Further training a pretrained model
                                      on a specific task
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 18. Practice checklist

Use this checklist to review the Phase 2 learning outcomes.

## Data preparation

-   [ ] Explain why data preprocessing is needed.
-   [ ] Handle missing values.
-   [ ] Remove duplicate records.
-   [ ] Identify and inspect outliers.
-   [ ] Encode categorical features.
-   [ ] Apply min-max normalization.
-   [ ] Explain standardization.
-   [ ] Create useful engineered features.
-   [ ] Avoid data leakage.

## Datasets and evaluation

-   [ ] Explain training, validation, and testing datasets.
-   [ ] Split a dataset using JavaScript.
-   [ ] Calculate MAE, MSE, and RMSE.
-   [ ] Explain TP, TN, FP, and FN.
-   [ ] Calculate accuracy, precision, and recall.
-   [ ] Explain why accuracy can be misleading.

## Algorithms

-   [ ] Explain and train simple linear regression.
-   [ ] Explain logistic regression and sigmoid.
-   [ ] Convert probabilities into classes using a threshold.
-   [ ] Explain decision-tree nodes and splitting.
-   [ ] Calculate Gini impurity.
-   [ ] Explain K-Means and centroids.
-   [ ] Implement a basic K-Means loop.
-   [ ] Explain learning rate, epochs, and batch size.
-   [ ] Explain regularization and early stopping.

## Practical JavaScript

-   [ ] Build a data preprocessing function.
-   [ ] Extract numerical features from text.
-   [ ] Implement a simple ML training loop.
-   [ ] Build a Naive Bayes spam classifier.
-   [ ] Explain Laplace smoothing.
-   [ ] Run a TensorFlow.js model.
-   [ ] Run a pretrained Transformers.js model.
-   [ ] Understand the difference between training and inference.

## Project extensions

-   [ ] Improve the spam classifier using a larger dataset.
-   [ ] Build a customer churn prediction application.
-   [ ] Build a movie recommendation prototype.

------------------------------------------------------------------------

# 19. Resources

## JavaScript machine learning

-   [TensorFlow.js](https://www.tensorflow.org/js)
-   [TensorFlow.js tutorials](https://www.tensorflow.org/js/tutorials)
-   [TensorFlow.js guide](https://www.tensorflow.org/js/guide)

## Transformer models

-   [Transformers.js
    documentation](https://huggingface.co/docs/transformers.js)
-   [Hugging Face Model Hub](https://huggingface.co/models)

## JavaScript and TypeScript

-   [Node.js documentation](https://nodejs.org/docs/latest/api/)
-   [TypeScript documentation](https://www.typescriptlang.org/docs/)

------------------------------------------------------------------------

## Phase 2 completion summary

In this phase, we moved from understanding machine learning concepts to
implementing and using machine learning tools with JavaScript.

We learned how to prepare data, create features, split datasets, train
models, evaluate predictions, and understand optimization. We studied
regression, classification, decision trees, and clustering. We
implemented a simple Naive Bayes spam classifier and explored
TensorFlow.js for custom model training and Transformers.js for
pretrained model inference.

**Phase 2 outcome:** A practical foundation in Machine Learning with
JavaScript, preparing us for Phase 3: Generative AI and Large Language
Model Fundamentals.
