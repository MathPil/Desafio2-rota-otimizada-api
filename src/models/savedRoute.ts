import mongoose, { Schema, Document } from 'mongoose';

export interface ISavedRoute extends Document {
  pointSetId: mongoose.Schema.Types.ObjectId;
  route: number[];
  totalDistance: number;
  calculatedAt: Date;
}

const SavedRouteSchema = new Schema({
  pointSetId: { type: mongoose.Schema.Types.ObjectId, ref: 'DeliveryPointSet', required: true },
  route: { type: [Number], required: true },
  totalDistance: { type: Number, required: true },
  calculatedAt: { type: Date, default: Date.now }
});

export default mongoose.model<ISavedRoute>('SavedRoute', SavedRouteSchema);