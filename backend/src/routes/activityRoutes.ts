import { Router } from 'express';
import { listActivity } from '../controllers/activityController.js';
import { requireAuth } from '../middleware/auth.js';

export const activityRoutes = Router();
activityRoutes.get('/', requireAuth, listActivity);
