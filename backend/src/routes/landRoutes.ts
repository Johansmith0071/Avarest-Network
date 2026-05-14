import { Router } from 'express';
import { searchLandRecords } from '../controllers/landController.js';
import { requireAuth } from '../middleware/auth.js';

export const landRoutes = Router();
landRoutes.get('/search', requireAuth, searchLandRecords);
