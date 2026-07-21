import { InferSchemaType, Model, Schema, model, models } from 'mongoose';

const workoutSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true
    },
    durationMinutes: { type: Number, required: true, min: 1 },
    targetMuscles: [{ type: String, required: true, trim: true }],
    equipment: [{ type: String, required: true, trim: true }],
    description: { type: String, required: true, trim: true },
    isFeatured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export type Workout = InferSchemaType<typeof workoutSchema>;

const WorkoutModel = (models.Workout as Model<Workout>) || model<Workout>('Workout', workoutSchema);

export default WorkoutModel;
