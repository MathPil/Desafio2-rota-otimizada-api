import mongoose, { Schema, Document } from "mongoose";
import { IDeliveryPoint } from "./deliveryPoint";

export interface IDeliveryPointSet extends Document {
  points: IDeliveryPoint[];
}

const DeliveryPointSetSchema = new Schema({
  points: [
    {
      id: { type: Number, required: true },
      x: { type: Number, required: true },
      y: { type: Number, required: true },
    },
  ],
});

export default mongoose.model<IDeliveryPointSet>(
  "DeliveryPointSet",
  DeliveryPointSetSchema
);