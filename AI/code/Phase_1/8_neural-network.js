function predictPurchase(websiteVisits, productsViewed) {
  const weights = [0.6, 0.4];
  const bias = -5;

  const total =
    websiteVisits * weights[0] +
    productsViewed * weights[1] +
    bias;

  const score = 1 / (1 + Math.exp(-total));

  return {
    score,
    prediction: score >= 0.5 ? "Likely to buy" : "Unlikely to buy"
  };
}

console.log(predictPurchase(10, 5));
console.log(predictPurchase(2, 1));