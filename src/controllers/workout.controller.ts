import { Request, Response } from 'express';
import { WorkoutService } from '../services/workout.service';
import { successResponse, errorResponse } from '../utils/response.util';

export class WorkoutController {
    private workoutService: WorkoutService;

    constructor() {
        this.workoutService = new WorkoutService();
    }

    // Use arrow functions to bind 'this' automatically or bind in constructor
    create = async (req: Request, res: Response) => {
        try {
            const workout = await this.workoutService.createWorkout(req.body);
            successResponse(res, 201, 'Workout created successfully', workout);
        } catch (error: any) {
            errorResponse(res, 500, error.message);
        }
    };

    getAll = async (req: Request, res: Response) => {
        try {
            // Extract query params for filtering later
            const workouts = await this.workoutService.getAllWorkouts();
            successResponse(res, 200, 'Workouts fetched successfully', workouts);
        } catch (error: any) {
            errorResponse(res, 500, error.message);
        }
    };

    getOne = async (req: Request, res: Response) => {
        try {
            const workout = await this.workoutService.getWorkoutById(req.params.id);
            if (!workout) {
                return errorResponse(res, 404, 'Workout not found');
            }
            successResponse(res, 200, 'Workout fetched successfully', workout);
        } catch (error: any) {
            errorResponse(res, 500, error.message);
        }
    };

    update = async (req: Request, res: Response) => {
        try {
            const workout = await this.workoutService.updateWorkout(req.params.id, req.body);
            if (!workout) {
                return errorResponse(res, 404, 'Workout not found');
            }
            successResponse(res, 200, 'Workout updated successfully', workout);
        } catch (error: any) {
            errorResponse(res, 500, error.message);
        }
    };

    delete = async (req: Request, res: Response) => {
        try {
            const workout = await this.workoutService.deleteWorkout(req.params.id);
            if (!workout) {
                return errorResponse(res, 404, 'Workout not found');
            }
            successResponse(res, 200, 'Workout deleted successfully', null);
        } catch (error: any) {
            errorResponse(res, 500, error.message);
        }
    };
}
