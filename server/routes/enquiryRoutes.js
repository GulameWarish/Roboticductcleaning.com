import express from 'express';
import {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updatePipelineStatus,
  addInternalNote,
  updateEnquiry,
  deleteEnquiry,
} from '../controllers/enquiryController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .post(createEnquiry)
  .get(protect, authorize('admin', 'manager'), getEnquiries);

router.route('/:id')
  .get(protect, authorize('admin', 'manager'), getEnquiryById)
  .put(protect, authorize('admin', 'manager'), updateEnquiry)
  .delete(protect, authorize('admin'), deleteEnquiry);

router.route('/:id/status')
  .patch(protect, authorize('admin', 'manager'), updatePipelineStatus);

router.route('/:id/notes')
  .post(protect, authorize('admin', 'manager'), addInternalNote);

export default router;
