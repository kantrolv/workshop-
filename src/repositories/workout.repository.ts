import { BaseRepository } from './base.repository';
import { IWorkout, Workout } from '../models/workout.model';

export class WorkoutRepository extends BaseRepository<IWorkout> {
    constructor() {
        super(Workout);
    }

    // Add specific query methods here if needed
    // Example: async findByDifficulty(level: string) { ... }
}
