import { Router } from 'express';
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
} from './task.controller';
import { createTaskValidation, updateTaskValidation } from './task.validation';
import { validate } from '../../middleware/validate.middleware';
import { authenticate } from '../../middleware/auth.middleware';

const router = Router();

router.use(authenticate);

router.post('/', validate(createTaskValidation), createTask);
router.get('/', getAllTasks);
router.get('/stats', getTaskStats);
router.get('/:id', getTaskById);
router.put('/:id', validate(updateTaskValidation), updateTask);
router.delete('/:id', deleteTask);

export default router;
