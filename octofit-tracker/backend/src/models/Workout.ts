import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const workoutSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    focusArea: { type: String, required: true, trim: true },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
    },
    durationMinutes: { type: Number, required: true, min: 1 },
    equipment: [{ type: String, trim: true }],
    steps: [{ type: String, trim: true }],
    personalizedFor: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

export type Workout = InferSchemaType<typeof workoutSchema>;

const WorkoutModel = mongoose.models.Workout || mongoose.model('Workout', workoutSchema);

export default WorkoutModel;
