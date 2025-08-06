import mongoose, { Schema, Document } from "mongoose";

export interface IDeliveryPoint extends Document {
  id: number;
  x: number;
  y: number;
}

const DeliveryPointSchema = new Schema({
  id: {
    type: Number,
    required: true,
    unique: true,
  },
  x: {
    type: Number,
    required: true,
  },
  y: {
    type: Number,
    required: true,
  },
});

export default mongoose.model<IDeliveryPoint>(
  "DeliveryPoint",
  DeliveryPointSchema
);