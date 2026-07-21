import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const teamSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    city: { type: String, required: true, trim: true },
    captain: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    membersCount: { type: Number, default: 0, min: 0 },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

export type Team = InferSchemaType<typeof teamSchema>;

const TeamModel = mongoose.models.Team || mongoose.model('Team', teamSchema);

export default TeamModel;
