const customers = [
  { id: 1, age: 25, salary: 30000, city: "Chennai" },
  { id: 2, age: null, salary: 40000, city: "Madurai" },
  { id: 3, age: 28, salary: 35000, city: "Chennai" },
  { id: 1, age: 25, salary: 30000, city: "Chennai" }
];

// Step 1: Remove duplicate customers
const unique = [
  ...new Map(customers.map(c => [c.id, c])).values()
];

// Step 2: Calculate average age
const validAges = unique
  .filter(c => c.age !== null)
  .map(c => c.age);

const averageAge =
  validAges.reduce((sum, age) => sum + age, 0)
  / validAges.length;

// Step 3: Fill missing ages
const cleaned = unique.map(c => ({
  ...c,
  age: c.age ?? averageAge
}));

// Step 4: Encode city
const cityMap = {
  Chennai: 0,
  Madurai: 1
};

const processed = cleaned.map(c => ({
  age: c.age,
  salary: c.salary,
  city: cityMap[c.city]
}));

console.log("Processed dataset:", processed);