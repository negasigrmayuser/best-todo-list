/**
 * ============================================================
 * middleware/authMiddleware.js — JWT Authentication Guard
 * ============================================================
 *
 * WHAT: Express middleware that runs BEFORE protected route handlers.
 *       It reads the JWT from the Authorization header, verifies it,
 *       loads the user from MongoDB, and attaches them to req.user.
 *
 * WHY:  Goal routes must only work for logged-in users. This middleware
 *       is the gatekeeper — no valid token = 401 Unauthorized.
 *
 * HOW:  1. Extract "Bearer <token>" from Authorization header
 *       2. jwt.verify() with JWT_SECRET
 *       3. User.findById(decoded.id) — password excluded
 *       4. req.user = user document → next()
 *
 * CONNECTS TO:
 *   - utils/generateToken.js  → same JWT_SECRET used to sign tokens
 *   - models/User.js          → loads user by id from token payload
 *   - goalRoutes.js           → protect all /api/goals routes
 *   - authRoutes.js           → protect GET /api/users/me
 *   - frontend Axios            → sends Authorization: Bearer <token>
 * ============================================================
 */

import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

/**
 * protect — Require a valid JWT before allowing access to a route.
 *
 * Usage in routes:
 *   router.get('/', protect, getGoals);
 *
 * After success, controllers use req.user._id to scope data to this user.
 */
const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Standard format: Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Split "Bearer TOKEN" and take the token part (index 1)
      token = req.headers.authorization.split(' ')[1];

      // Verify signature and expiry — throws if invalid or expired
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Load user without password field (select: '-password')
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        res.status(401);
        throw new Error('User not found');
      }

      // Token valid, user exists — proceed to the route handler
      next();
    } catch (error) {
      res.status(401);
      throw new Error('Not authorized, token failed');
    }
  }

  if (!token) {
    // Try to read token from cookies as a fallback
    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');
        if (!req.user) {
          res.status(401);
          throw new Error('User not found');
        }
        return next();
      } catch (error) {
        res.status(401);
        throw new Error('Not authorized, token failed');
      }
    }

    res.status(401);
    throw new Error('Not authorized, no token');
  }
});

export { protect };
