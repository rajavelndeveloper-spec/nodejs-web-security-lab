
const houses = [
  { size: 500, price: 10000 },
  { size: 1000, price: 20000 },
  { size: 1500, price: 30000 },
  { size: 2000, price: 40000 }
];

// Find price per square foot
const totalPricePerSqFt = houses.reduce(
  (sum, house) => sum + house.price / house.size,
  0
);

console.log("totalPricePerSqFt",totalPricePerSqFt)
const averagePricePerSqFt =
  totalPricePerSqFt / houses.length;
console.log("averagePricePerSqFt",averagePricePerSqFt)

// Predict a new house price
function predictHousePrice(size) {
  return size * averagePricePerSqFt;
}

console.log(predictHousePrice(3000));
