/**
 * ============================================================
 * routes/authRoutes.js — Authentication API Routes
 * ============================================================
 *
 * WHAT: Maps HTTP URLs and methods to auth controller functions.
 *       Routes are thin — they only dytefine "which URL calls which handler".
 *
 * WHY:  Keeps server.js clean. All auth endpoints live under /api/users.
 *
 * HOW:  Express Router groups routes. protect middleware guards /me.
 *
 * CONNECTS TO:
 *   - server.js              → app.use('/api/users', authRoutes)
 *   - authController.js      → registerUser, loginUser, getMe
 *   - authMiddleware.js      → protect on GET /me
 *   - frontend authService.js → POST register/login, GET me
 * ============================================================
 */

import express from 'express';
import { registerUser, loginUser, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

// Create a mini Express app for auth routes only
const router = express.Router();

/**
 * Public routes — no token required
 */
router.post('/register', registerUser);
router.post('/login', loginUser);

/**
 * Private route — protect runs first, then getMe
 * GET /api/users/me returns logged-in user profile
 */
router.get('/me', protect, getMe);

export default router;
