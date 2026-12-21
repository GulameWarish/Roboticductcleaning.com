import express from 'express';
import {
  getServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getServices)
  .post(protect, authorize('admin', 'manager'), createService);

router.route('/:slug')
  .get(getServiceBySlug);

router.route('/:id')
  .put(protect, authorize('admin', 'manager'), updateService)
  .delete(protect, authorize('admin'), deleteService);

export default router;
