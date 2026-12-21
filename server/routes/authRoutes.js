import express from 'express';
import { body } from 'express-validator';
import { registerUser, loginUser, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.post(
  '/register',
  [
    body('name').trim().isLength({ min: 2, max: 60 }).withMessage('სახელი უნდა იყოს 2-დან 60 სიმბოლომდე'),
    body('email').isEmail().normalizeEmail().withMessage('მიუთითეთ ვალიდური ელ-ფოსტა'),
    body('password').isLength({ min: 6 }).withMessage('პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს'),
    body('role').optional().isIn(['student', 'teacher', 'tutor']).withMessage('არასწორი როლი'),
    validateRequest,
  ],
  registerUser
);

router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail().withMessage('მიუთითეთ ვალიდური ელ-ფოსტა'),
    body('password').notEmpty().withMessage('პაროლი აუცილებელია'),
    validateRequest,
  ],
  loginUser
);

router.get('/me', protect, getMe);

export default router;
