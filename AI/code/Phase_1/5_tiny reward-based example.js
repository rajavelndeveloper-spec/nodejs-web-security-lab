
const actions = {
  moveLeft: -1,
  moveRight: 10
};

let totalReward = 0;

for (let i = 0; i < 5; i++) {
  const selectedAction = "moveRight";

  const reward = actions[selectedAction];

  totalReward += reward;

  console.log(
    selectedAction,
    "Reward:",
    reward
  );
}

console.log("Total reward:", totalReward);
