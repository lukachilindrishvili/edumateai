import User from '../models/User.js';
import Lesson from '../models/Lesson.js';

/**
 * @desc    Get platform stats, users, and all lessons
 * @route   GET /api/admin/overview
 * @access  Private/Admin
 */
export const getAdminOverview = async (req, res, next) => {
  try {
    const [users, lessons] = await Promise.all([
      User.find().select('-password').sort({ createdAt: -1 }),
      Lesson.find().populate('user', 'name email role').sort({ createdAt: -1 }),
    ]);

    const aiLessonsCount = lessons.filter((l) => l.aiGenerated).length;

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers: users.length,
          totalLessons: lessons.length,
          aiLessonsCount,
        },
        users,
        lessons,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a user's role
 * @route   PATCH /api/admin/users/:id/role
 * @access  Private/Admin
 */
export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (role === 'admin') {
      res.status(403);
      throw new Error('ადმინისტრატორის როლის მინიჭება აკრძალულია');
    }
    if (req.params.id === String(req.user._id)) {
      res.status(400);
      throw new Error('საკუთარი ადმინისტრატორის როლის შეცვლა შეუძლებელია');
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      res.status(404);
      throw new Error('მომხმარებელი ვერ მოიძებნა');
    }

    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a user and their lessons
 * @route   DELETE /api/admin/users/:id
 * @access  Private/Admin
 */
export const deleteUser = async (req, res, next) => {
  try {
    if (req.params.id === String(req.user._id)) {
      res.status(400);
      throw new Error('საკუთარი ანგარიშის წაშლა შეუძლებელია');
    }

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error('მომხმარებელი ვერ მოიძებნა');
    }

    await Lesson.deleteMany({ user: req.params.id });
    res.json({ success: true, message: 'მომხმარებელი და მისი გაკვეთილები წაიშალა' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete any lesson
 * @route   DELETE /api/admin/lessons/:id
 * @access  Private/Admin
 */
export const deleteAnyLesson = async (req, res, next) => {
  try {
    const lesson = await Lesson.findByIdAndDelete(req.params.id);
    if (!lesson) {
      res.status(404);
      throw new Error('გაკვეთილი ვერ მოიძებნა');
    }

    res.json({ success: true, message: 'გაკვეთილი წაიშალა' });
  } catch (error) {
    next(error);
  }
};
