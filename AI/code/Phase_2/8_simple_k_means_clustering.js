const customers = [
  [1000],
  [1200],
  [1500],
  [8000],
  [8500],
  [9000]
];

let centroids = [
  [1000],
  [9000]
];

const k = 2;

function distance(point1, point2) {
  return Math.abs(point1[0] - point2[0]);
}

function assignClusters(data, centroids) {
  return data.map(point => {
    let closestCluster = 0;
    let minDistance = Infinity;

    centroids.forEach((centroid, index) => {
      const currentDistance = distance(point, centroid);

      if (currentDistance < minDistance) {
        minDistance = currentDistance;
        closestCluster = index;
      }
    });

    return closestCluster;
  });
}

let assignments = assignClusters(customers, centroids);

console.log(assignments);