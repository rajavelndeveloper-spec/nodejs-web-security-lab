// Training data
const dataset = [
  { size: 1000, price: 20 },
  { size: 1500, price: 30 },
  { size: 2000, price: 40 },
  { size: 2500, price: 50 },
  { size: 3000, price: 60 }
];

// A manually selected model parameter
const pricePerSqFt = 20 / 1000;

// Inference function
function predictHousePrice(size) {
  return size * pricePerSqFt;
}

// Predict a new house price
const newHouseSize = 3500;

const prediction = predictHousePrice(newHouseSize);

console.log(`Predicted price: ₹${prediction} lakh`);