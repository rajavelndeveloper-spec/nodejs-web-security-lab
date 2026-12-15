
const houses = [
  { area: 1000, price: 100000 },
  { area: 1200, price: 120000 },
  { area: 1500, price: 150000 },
  { area: 1800, price: 180000 },
  { area: 2000, price: 200000 },
  { area: 2200, price: 220000 },
  { area: 2500, price: 250000 },
  { area: 2800, price: 280000 },
  { area: 3000, price: 300000 },
  { area: 3500, price: 350000 }
];

// Shuffle the dataset
function shuffle(data) {
  return [...data].sort(() => Math.random() - 0.5);
}

// Split into training and testing data
const shuffledData = shuffle(houses);

const splitIndex = Math.floor(shuffledData.length * 0.8);

const trainingData = shuffledData.slice(0, splitIndex);
const testingData = shuffledData.slice(splitIndex);

console.log("Training data:", trainingData);
console.log("Testing data:", testingData);

console.log("Training records:", trainingData.length);
console.log("Testing records:", testingData.length);
