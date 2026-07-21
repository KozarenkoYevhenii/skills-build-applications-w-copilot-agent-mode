import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const leaderboardEntrySchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    score: { type: Number, required: true, min: 0 },
    rank: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const leaderboardSchema = new Schema(
  {
    period: { type: String, required: true, trim: true },
    metric: { type: String, required: true, trim: true },
    entries: { type: [leaderboardEntrySchema], default: [] },
    generatedAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

export type Leaderboard = InferSchemaType<typeof leaderboardSchema>;

const LeaderboardModel =
  mongoose.models.Leaderboard || mongoose.model('Leaderboard', leaderboardSchema);

export default LeaderboardModel;
