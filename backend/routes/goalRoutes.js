/**
 * ============================================================
 * routes/goalRoutes.js — Goal API Routes
 * ============================================================
 *
 * WHAT: Maps all goal-related URLs to goalController handlers.
 *       Every route is protected — user must send a valid JWT.
 *
 * WHY:  Goals are private per user. All endpoints require authentication
 *       so anonymous users cannot read or modify goals.
 *
 * HOW:  router.use(protect) runs protect on EVERY route in this file.
 *       Then individual routes map HTTP methods to controller functions.
 *
 * CONNECTS TO:
 *   - server.js              → app.use('/api/goals', goalRoutes)
 *   - goalController.js      → getGoals, createGoal, updateGoal, etc.
 *   - authMiddleware.js      → protect on all routes
 *   - frontend goalService.js → CRUD API calls with JWT header
 * ============================================================
 */

import express from 'express';
import {
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal,
  toggleComplete,
} from '../controllers/goalController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * Apply protect to ALL routes below — no token = 401 for any goal endpoint
 */
router.use(protect);

/**
 * GET    /api/goals              → list user's goals
 * POST   /api/goals              → create new goal
 * PUT    /api/goals/:id          → update goal
 * DELETE /api/goals/:id          → delete goal
 * PATCH  /api/goals/:id/complete → toggle completed status
 */
router.route('/').get(getGoals).post(createGoal);

router
  .route('/:id')
  .put(updateGoal)
  .delete(deleteGoal);

router.patch('/:id/complete', toggleComplete);

export default router;



