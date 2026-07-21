import { InferSchemaType, Model, Schema, model, models } from 'mongoose';

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    teamName: { type: String, required: true, trim: true },
    level: { type: String, required: true, trim: true },
    totalPoints: { type: Number, required: true, min: 0 },
    streakDays: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
);

export type User = InferSchemaType<typeof userSchema>;

const UserModel = (models.User as Model<User>) || model<User>('User', userSchema);

export default UserModel;
