import express from 'express';
import { body } from 'express-validator';
import {
  getAdminOverview,
  updateUserRole,
  deleteUser,
  deleteAnyLesson,
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.use(protect, adminOnly);

router.get('/overview', getAdminOverview);
router.patch(
  '/users/:id/role',
  [
    body('role')
      .isIn(['student', 'teacher', 'tutor'])
      .withMessage('არასწორი როლი'),
    validateRequest,
  ],
  updateUserRole
);
router.delete('/users/:id', deleteUser);
router.delete('/lessons/:id', deleteAnyLesson);

export default router;
