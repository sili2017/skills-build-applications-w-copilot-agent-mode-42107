import { InferSchemaType, Model, Schema, model, models } from 'mongoose';

const leaderboardSchema = new Schema(
  {
    period: {
      type: String,
      enum: ['daily', 'weekly', 'monthly'],
      required: true
    },
    entries: [
      {
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        score: { type: Number, required: true, min: 0 },
        rank: { type: Number, required: true, min: 1 }
      }
    ],
    publishedAt: { type: Date, required: true }
  },
  { timestamps: true }
);

export type Leaderboard = InferSchemaType<typeof leaderboardSchema>;

const LeaderboardModel =
  (models.Leaderboard as Model<Leaderboard>) || model<Leaderboard>('Leaderboard', leaderboardSchema);

export default LeaderboardModel;
