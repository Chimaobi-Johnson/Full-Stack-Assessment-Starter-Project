
import { Router } from 'express';
import * as tasks from '../controllers/taskController.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errors.js';


export const tasksRouter = Router();
tasksRouter.get('/', asyncHandler(tasks.list));
tasksRouter.get('/:id', asyncHandler(tasks.get));
tasksRouter.post('/', requireAuth, asyncHandler(tasks.create));
tasksRouter.put('/:id', requireAuth, asyncHandler(tasks.update));
tasksRouter.delete('/:id', requireAuth, asyncHandler(tasks.remove));
