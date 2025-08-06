import { IDeliveryPoint } from "../models/deliveryPoint";

const calculateDistance = (p1: IDeliveryPoint, p2: IDeliveryPoint): number => {
  return Math.sqrt((p2.x - p1.x) ** 2 + (p2.y - p1.y) ** 2);
};

export const nearestNeighbor = (points: IDeliveryPoint[]): { route: number[], totalDistance: number } => {
  if (points.length === 0) {
    return { route: [], totalDistance: 0 };
  }
  if (points.length === 1) {
    return { route: [points[0].id], totalDistance: 0 };
  }

  const [startPoint, ...remainingPoints] = points;

  const route: number[] = [startPoint.id];
  let currentPoint = startPoint;
  let totalDistance = 0;

  while (remainingPoints.length > 0) {
    let nextPointIndex = -1;
    let shortestDistance = Infinity;

    remainingPoints.forEach((point, index) => {
      const distance = calculateDistance(currentPoint, point);
      if (distance < shortestDistance) {
        shortestDistance = distance;
        nextPointIndex = index;
      }
    });
    
    if (nextPointIndex !== -1) {
        const nextPoint = remainingPoints[nextPointIndex];

        route.push(nextPoint.id);
        totalDistance += shortestDistance;
        currentPoint = nextPoint;
        
        remainingPoints.splice(nextPointIndex, 1);
    } else {
        break;
    }
  }

  return {
    route: route,
    totalDistance: parseFloat(totalDistance.toFixed(2))
  };
};