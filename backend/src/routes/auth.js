import { Router } from 'express';
import * as auth from '../controllers/authController.js';
import { asyncHandler } from '../middleware/errors.js';

export const authRouter = Router();

authRouter.post('/login', asyncHandler(auth.login));