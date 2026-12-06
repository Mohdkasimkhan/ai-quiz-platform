
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';

export default async function auth(req, res, next) {
  const authHeader = req.headers.authorization;

  const token = authHeader?.startsWith('Bearer ')
    ? authHeader.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({
      message: 'Authentication required.',
    });
  }

  let payload;

  // Verify the JWT separately from the database lookup.
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({
      message: 'Invalid or expired token.',
    });
  }

  if (
    !payload ||
    typeof payload !== 'object' ||
    !mongoose.isValidObjectId(payload.id)
  ) {
    return res.status(401).json({
      message: 'Invalid token payload.',
    });
  }

  // Database errors go to the centralized error handler.
  try {
    const user = await User.findById(payload.id);

    if (!user) {
      return res.status(401).json({
        message: 'User no longer exists.',
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
}
