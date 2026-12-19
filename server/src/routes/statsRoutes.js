import { Router } from 'express';
import { getAdminDashboardStats, getPublicStats } from '../controllers/statsController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/public', getPublicStats);
router.get('/admin', requireAdmin, getAdminDashboardStats);

export default router;
