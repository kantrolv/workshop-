import { WorkoutRepository } from '../repositories/workout.repository';
import { IWorkout } from '../models/workout.model';

export class WorkoutService {
    private workoutRepository: WorkoutRepository;

    constructor() {
        this.workoutRepository = new WorkoutRepository();
    }

    async createWorkout(data: Partial<IWorkout>): Promise<IWorkout> {
        return await this.workoutRepository.create(data);
    }

    async getAllWorkouts(filter: any = {}, options: any = {}): Promise<IWorkout[]> {
        return await this.workoutRepository.findAll(filter, options);
    }

    async getWorkoutById(id: string): Promise<IWorkout | null> {
        return await this.workoutRepository.findById(id);
    }

    async updateWorkout(id: string, data: Partial<IWorkout>): Promise<IWorkout | null> {
        return await this.workoutRepository.update(id, data);
    }

    async deleteWorkout(id: string): Promise<IWorkout | null> {
        return await this.workoutRepository.delete(id);
    }
}
