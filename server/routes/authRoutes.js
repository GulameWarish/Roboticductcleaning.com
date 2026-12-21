import express from 'express';
import {
  login,
  getMe,
  updateProfile,
  createUser,
  getUsers,
  deleteUser,
} from '../controllers/authController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);

// User administration
router.route('/users')
  .get(protect, authorize('admin'), getUsers)
  .post(protect, authorize('admin'), createUser);

router.route('/users/:id')
  .delete(protect, authorize('admin'), deleteUser);

export default router;
