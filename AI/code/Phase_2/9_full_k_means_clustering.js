    const data = [
  [1000],
  [1200],
  [1500],
  [8000],
  [8500],
  [9000]
];

let centroids = [[1000], [9000]];

function distance(a, b) {
  return Math.abs(a[0] - b[0]);
}

function assignClusters(data, centroids) {
  return data.map(point => {
    let bestCluster = 0;
    let minDistance = Infinity;

    centroids.forEach((center, index) => {
      const d = distance(point, center);

      if (d < minDistance) {
        minDistance = d;
        bestCluster = index;
      }
    });

    return bestCluster;
  });
}

function updateCentroids(data, assignments, k) {
  return Array.from({ length: k }, (_, cluster) => {
    const points = data.filter(
      (_, i) => assignments[i] === cluster
    );

    if (points.length === 0) {
      return centroids[cluster];
    }

    const mean =
      points.reduce((sum, p) => sum + p[0], 0) /
      points.length;

    return [mean];
  });
}

for (let iteration = 0; iteration < 10; iteration++) {
  const assignments = assignClusters(data, centroids);
  const newCentroids = updateCentroids(
    data,
    assignments,
    centroids.length
  );
  console.log("newCentroids",newCentroids)

  const converged = newCentroids.every(
    (center, i) => center[0] === centroids[i][0]
  );

  centroids = newCentroids;

  if (converged) break;
}

const finalAssignments = assignClusters(data, centroids);

console.log("Centroids:", centroids);
console.log("Clusters:", finalAssignments);