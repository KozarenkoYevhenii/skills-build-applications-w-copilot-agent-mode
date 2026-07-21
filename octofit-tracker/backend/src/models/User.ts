import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
    },
    goals: [{ type: String, trim: true }],
    team: { type: Schema.Types.ObjectId, ref: 'Team', default: null },
    joinedAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

export type User = InferSchemaType<typeof userSchema>;

const UserModel = mongoose.models.User || mongoose.model('User', userSchema);

export default UserModel;
