import { Router } from 'express';
import {
  approveSubmission,
  createSubmission,
  deleteSubmission,
  listSubmissions,
  rejectSubmission,
} from '../controllers/submissionController.js';
import { requireAdmin } from '../middleware/auth.js';
import { formSubmissionLimiter } from '../middleware/rateLimiter.js';
import { uploadImages } from '../middleware/upload.js';

const router = Router();

// Public owner property submission
router.post('/', formSubmissionLimiter, uploadImages, createSubmission);

// Protected admin management
router.get('/', requireAdmin, listSubmissions);
router.post('/:id/approve', requireAdmin, approveSubmission);
router.post('/:id/reject', requireAdmin, rejectSubmission);
router.delete('/:id', requireAdmin, deleteSubmission);

export default router;
