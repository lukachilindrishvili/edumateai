import express from 'express';
import { body } from 'express-validator';
import { generateStudyHelp } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.post(
  '/assist',
  protect,
  [
    body('subject').trim().notEmpty().withMessage('საგანი აუცილებელია'),
    body('grade').trim().notEmpty().withMessage('კლასი/დონე აუცილებელია'),
    body('topic').trim().isLength({ min: 2, max: 500 }).withMessage('თემა უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს'),
    body('mode').optional().isIn(['explain', 'quiz', 'lesson_plan', 'summary']).withMessage('არასწორი რეჟიმი'),
    validateRequest,
  ],
  generateStudyHelp
);

export default router;
