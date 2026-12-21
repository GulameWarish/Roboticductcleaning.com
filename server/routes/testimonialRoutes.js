import express from 'express';
import {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getTestimonials)
  .post(protect, authorize('admin', 'manager'), createTestimonial);

router.route('/:id')
  .put(protect, authorize('admin', 'manager'), updateTestimonial)
  .delete(protect, authorize('admin'), deleteTestimonial);

export default router;
