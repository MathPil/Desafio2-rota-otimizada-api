import DeliveryPointSet from '../models/deliveryPointsSet';
import SavedRoute from '../models/savedRoute';
import { nearestNeighbor } from '../utils/routeOptimizer';
import { IDeliveryPoint } from '../models/deliveryPoint';

class RouteService {
  public async createPointSet(points: IDeliveryPoint[]) {
    if (!points || points.length === 0) {
      throw new Error('Delivery points must be a no empty array.');
    }
    const newPointSet = new DeliveryPointSet({ points });
    await newPointSet.save();
    return newPointSet;
  }

  public async getPointSetById(id: string) {
    const pointSet = await DeliveryPointSet.findById(id);
    if (!pointSet) {
      throw new Error('Point set not found.');
    }
    return pointSet;
  }
  
  public async updatePointSet(id: string, newPoints: IDeliveryPoint[]) {
    const pointSet = await this.getPointSetById(id);

    newPoints.forEach(newPoint => {
      const index = pointSet.points.findIndex(p => p.id === newPoint.id);
      if (index !== -1) {
        pointSet.points[index] = newPoint;
      } else {
        pointSet.points.push(newPoint);
      }
    });

    await pointSet.save();
    return pointSet;
  }

  public async calculateAndSaveRoute(pointSetId: string) {
    const pointSet = await this.getPointSetById(pointSetId);
    const result = nearestNeighbor(pointSet.points);

    const savedRoute = new SavedRoute({
      pointSetId: pointSet._id,
      route: result.route,
      totalDistance: result.totalDistance,
    });
    await savedRoute.save();

    return savedRoute;
  }

  public async getRouteHistory() {
    return await SavedRoute.find().sort({ calculatedAt: -1 });
  }

  public async deleteRoute(routeId: string) {
    const result = await SavedRoute.findByIdAndDelete(routeId);
    if (!result) {
      throw new Error('Route not found.');
    }
    return { message: 'Route deleted successfully.' };
  }
}

export default new RouteService();