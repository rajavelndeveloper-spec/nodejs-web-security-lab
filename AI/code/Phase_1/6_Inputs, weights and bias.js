const websiteVisits = 10;
const productsViewed = 5;

const visitWeight = 0.6;
const productWeight = 0.4;
const bias = 1;

const result =
  websiteVisits * visitWeight +
  productsViewed * productWeight +
  bias;

console.log(result);