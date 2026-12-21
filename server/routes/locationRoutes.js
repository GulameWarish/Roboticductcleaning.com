import express from 'express';
import {
  getLocations,
  getLocationBySlug,
  createLocation,
  updateLocation,
  deleteLocation,
} from '../controllers/locationController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getLocations)
  .post(protect, authorize('admin', 'manager'), createLocation);

router.route('/:slug')
  .get(getLocationBySlug);

router.route('/:id')
  .put(protect, authorize('admin', 'manager'), updateLocation)
  .delete(protect, authorize('admin'), deleteLocation);

export default router;
