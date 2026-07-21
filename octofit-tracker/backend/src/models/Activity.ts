import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const activitySchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['run', 'cycle', 'strength', 'yoga', 'swim', 'hiit'],
      required: true,
    },
    durationMinutes: { type: Number, required: true, min: 1 },
    caloriesBurned: { type: Number, required: true, min: 1 },
    distanceKm: { type: Number, default: 0, min: 0 },
    activityDate: { type: Date, required: true },
  },
  { versionKey: false }
);

export type Activity = InferSchemaType<typeof activitySchema>;

const ActivityModel = mongoose.models.Activity || mongoose.model('Activity', activitySchema);

export default ActivityModel;
