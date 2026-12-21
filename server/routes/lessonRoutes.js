import express from 'express';
import { body } from 'express-validator';
import {
  getLessons,
  getLessonById,
  createLesson,
  updateLesson,
  deleteLesson,
} from '../controllers/lessonController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = express.Router();

const lessonValidation = [
  body('title').trim().isLength({ min: 3, max: 120 }).withMessage('სათაური უნდა იყოს 3-დან 120 სიმბოლომდე'),
  body('subject').trim().notEmpty().withMessage('საგანი აუცილებელია'),
  body('grade').trim().notEmpty().withMessage('კლასი ან დონე აუცილებელია'),
  body('difficulty').optional().isIn(['დამწყები', 'საშუალო', 'რთული']).withMessage('არასწორი სირთულე'),
  body('status').optional().isIn(['დაგეგმილი', 'მიმდინარე', 'დასრულებული']).withMessage('არასწორი სტატუსი'),
  body('content').trim().isLength({ min: 5, max: 12000 }).withMessage('შინაარსი უნდა იყოს მინიმუმ 5 სიმბოლო'),
  validateRequest,
];

router.use(protect);

router.route('/').get(getLessons).post(lessonValidation, createLesson);
router.route('/:id').get(getLessonById).put(lessonValidation, updateLesson).delete(deleteLesson);

export default router;
