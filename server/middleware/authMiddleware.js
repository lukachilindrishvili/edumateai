import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Protects private routes by verifying the Bearer JWT token.
 */
export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401);
      throw new Error('ავტორიზაცია აუცილებელია (ტოკენი ვერ მოიძებნა)');
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      res.status(401);
      throw new Error('მომხმარებელი ვერ მოიძებნა');
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      res.status(401);
      return next(new Error('არასწორი ან ვადაგასული ტოკენი'));
    }
    next(error);
  }
};

/**
 * Restricts route access to admin users only.
 */
export const adminOnly = (req, res, next) => {
  const allowedEmail = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const isEmailAllowed = !allowedEmail || req.user?.email === allowedEmail;

  if (req.user?.role !== 'admin' || !isEmailAllowed) {
    res.status(403);
    return next(new Error('წვდომა აკრძალულია — საჭიროა ადმინისტრატორის უფლება'));
  }
  next();
};
