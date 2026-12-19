import { Router } from 'express';
import { changePassword, getCurrentAdmin, loginAdmin, logoutAdmin } from '../controllers/authController.js';
import { requireAdmin } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/login', authLimiter, loginAdmin);
router.post('/logout', logoutAdmin);
router.get('/me', requireAdmin, getCurrentAdmin);
router.patch('/password', requireAdmin, changePassword);

export default router;
