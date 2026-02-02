import { Router } from 'express';
import { WorkoutController } from '../controllers/workout.controller';

const router = Router();
const workoutController = new WorkoutController();

router.post('/', workoutController.create);
router.get('/', workoutController.getAll);
router.get('/:id', workoutController.getOne);
router.patch('/:id', workoutController.update);
router.delete('/:id', workoutController.delete);

export default router;
