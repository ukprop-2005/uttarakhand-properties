import { Router } from 'express';
import {
  createProperty,
  deleteProperty,
  getPropertyBySlugOrId,
  listProperties,
  quickUpdateProperty,
  updateProperty,
} from '../controllers/propertyController.js';
import { requireAdmin } from '../middleware/auth.js';
import { uploadImages } from '../middleware/upload.js';

const router = Router();

// Public routes
router.get('/', listProperties);
router.get('/:identifier', getPropertyBySlugOrId);

// Protected admin routes
router.post('/', requireAdmin, uploadImages, createProperty);
router.put('/:id', requireAdmin, uploadImages, updateProperty);
router.patch('/:id', requireAdmin, quickUpdateProperty);
router.delete('/:id', requireAdmin, deleteProperty);

export default router;
