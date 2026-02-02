import mongoose, { Schema, Document } from 'mongoose';

export enum DifficultyLevel {
    EASY = 'Easy',
    MEDIUM = 'Medium',
    HARD = 'Hard'
}

export interface IWorkout extends Document {
    title: string;
    description: string;
    duration: number; // in minutes
    difficulty: DifficultyLevel;
    createdAt: Date;
    updatedAt: Date;
}

const WorkoutSchema: Schema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    duration: {
        type: Number,
        required: true,
        min: 1
    },
    difficulty: {
        type: String,
        enum: Object.values(DifficultyLevel),
        default: DifficultyLevel.MEDIUM
    }
}, {
    timestamps: true
});

export const Workout = mongoose.model<IWorkout>('Workout', WorkoutSchema);
