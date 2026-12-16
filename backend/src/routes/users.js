import { Router } from 'express';
import * as users from '../controllers/userController.js';
import { asyncHandler } from '../middleware/errors.js';

export const usersRouter = Router();
usersRouter.get('/', asyncHandler(users.list));
usersRouter.get('/:id/tasks', asyncHandler(users.listTasks));