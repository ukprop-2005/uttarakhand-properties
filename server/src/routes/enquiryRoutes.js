import { Router } from 'express';
import {
  createEnquiry,
  deleteEnquiry,
  listEnquiries,
  updateEnquiry,
} from '../controllers/enquiryController.js';
import { requireAdmin } from '../middleware/auth.js';
import { formSubmissionLimiter } from '../middleware/rateLimiter.js';

const router = Router();

// Public enquiry submission
router.post('/', formSubmissionLimiter, createEnquiry);

// Protected admin management
router.get('/', requireAdmin, listEnquiries);
router.patch('/:id', requireAdmin, updateEnquiry);
router.delete('/:id', requireAdmin, deleteEnquiry);

export default router;
