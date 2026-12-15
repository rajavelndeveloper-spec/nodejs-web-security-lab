
const purchaseHistory = {
  user1: ["mobile", "mobile", "accessories", "mobile"],
  user2: ["laptop", "laptop", "accessories"],
  user3: ["mobile", "accessories", "mobile"]
};

function recommendCategory(userId) {
  const purchases = purchaseHistory[userId];

  if (!purchases) {
    return "No purchase history found";
  }

  const categoryCount = {};

  for (const category of purchases) {
    categoryCount[category] =
      (categoryCount[category] || 0) + 1;
  }

  const recommendedCategory = Object.entries(categoryCount)
    .sort((a, b) => b[1] - a[1])[0][0];

  return recommendedCategory;
}

console.log(recommendCategory("user1"));
console.log(recommendCategory("user2"));
