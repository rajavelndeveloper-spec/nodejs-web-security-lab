
const customers = [
  { name: "A", spending: 1000 },
  { name: "B", spending: 1200 },
  { name: "C", spending: 10000 },
  { name: "D", spending: 11000 }
];

const lowSpenders = customers.filter(
  customer => customer.spending < 5000
);

const highSpenders = customers.filter(
  customer => customer.spending >= 5000
);

console.log("Low spenders:", lowSpenders);
console.log("High spenders:", highSpenders);
