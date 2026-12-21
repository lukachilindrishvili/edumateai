import Lesson from '../models/Lesson.js';

/**
 * @desc    Get all lessons for the authenticated user
 * @route   GET /api/lessons
 * @access  Private
 */
export const getLessons = async (req, res, next) => {
  try {
    const { subject, status, search } = req.query;
    const filter = { user: req.user._id };

    if (subject && subject !== 'ყველა') {
      filter.subject = subject;
    }
    if (status && status !== 'ყველა') {
      filter.status = status;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ title: regex }, { content: regex }, { subject: regex }];
    }

    const lessons = await Lesson.find(filter).sort({ updatedAt: -1 });
    res.json({
      success: true,
      count: lessons.length,
      data: lessons,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single lesson by ID
 * @route   GET /api/lessons/:id
 * @access  Private
 */
export const getLessonById = async (req, res, next) => {
  try {
    const lesson = await Lesson.findOne({ _id: req.params.id, user: req.user._id });
    if (!lesson) {
      res.status(404);
      throw new Error('გაკვეთილი ვერ მოიძებნა');
    }

    res.json({ success: true, data: lesson });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new lesson
 * @route   POST /api/lessons
 * @access  Private
 */
export const createLesson = async (req, res, next) => {
  try {
    const { title, subject, grade, difficulty, status, content, aiGenerated } = req.body;

    const lesson = await Lesson.create({
      user: req.user._id,
      title,
      subject,
      grade,
      difficulty,
      status,
      content,
      aiGenerated: Boolean(aiGenerated),
    });

    res.status(201).json({
      success: true,
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing lesson
 * @route   PUT /api/lessons/:id
 * @access  Private
 */
export const updateLesson = async (req, res, next) => {
  try {
    const lesson = await Lesson.findOne({ _id: req.params.id, user: req.user._id });
    if (!lesson) {
      res.status(404);
      throw new Error('გაკვეთილი ვერ მოიძებნა');
    }

    const allowedFields = ['title', 'subject', 'grade', 'difficulty', 'status', 'content'];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        lesson[field] = req.body[field];
      }
    });

    const updatedLesson = await lesson.save();
    res.json({
      success: true,
      data: updatedLesson,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a lesson
 * @route   DELETE /api/lessons/:id
 * @access  Private
 */
export const deleteLesson = async (req, res, next) => {
  try {
    const lesson = await Lesson.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!lesson) {
      res.status(404);
      throw new Error('გაკვეთილი ვერ მოიძებნა');
    }

    res.json({
      success: true,
      message: 'გაკვეთილი წარმატებით წაიშალა',
    });
  } catch (error) {
    next(error);
  }
};
