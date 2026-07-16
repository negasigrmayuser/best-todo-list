/**
 * ============================================================
 * controllers/goalController.js — Goal CRUD Business Logic
 * ============================================================
 *
 * WHAT: Handles all goal (todo) operations for the logged-in user.
 *       Every query filters by req.user._id so users NEVER see
 *       another user's goals.
 *
 * WHY:  Core feature of the app — create, read, update, delete,
 *       and toggle completion of goals.
 *
 * HOW:  All routes use protect middleware first → req.user exists.
 *       Find/update/delete always check goal.user === req.user._id.
 *
 * CONNECTS TO:
 *   - models/Goal.js         → database operations
 *   - authMiddleware.js      → req.user on every request
 *   - goalRoutes.js          → maps URLs to these handlers
 *   - frontend GoalContext   → calls via goalService.js
 * ============================================================
 */

import asyncHandler from 'express-async-handler';
import Goal from '../models/Goal.js';

/**
 * @desc    Get all goals for logged-in user
 * @route   GET /api/goals
 * @access  Private7
 *
 * Returns array of goals belonging to req.user only.
 * Frontend handles search, filter, sort client-side.
 */
const getGoals = asyncHandler(async (req, res) => {
  const goals = await Goal.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, data: goals });
});

/**
 * @desc    Create a new goal
 * @route   POST /api/goals
 * @access  Private
 *
 * Body: { title, description? }
 * Automatically attaches req.user._id as owner.
 */
const createGoal = asyncHandler(async (req, res) => {
  const { title, description } = req.body;

  if (!title || !title.trim()) {
    res.status(400);
    throw new Error('Please add a goal title');
  }

  const goal = await Goal.create({
    user: req.user._id,
    title: title.trim(),
    description: description ? description.trim() : '',
  });

  res.status(201).json({ success: true, data: goal });
});

/**
 * @desc    Update a goal
 * @route   PUT /api/goals/:id
 * @access  Private
 *
 * Body: { title, description, completed? }
 * Only updates if goal belongs to current user.
 */
const updateGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  // Security: reject if goal belongs to another user
  if (goal.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to update this goal');
  }

  const { title, description, completed } = req.body;

  if (title !== undefined) {
    if (!title.trim()) {
      res.status(400);
      throw new Error('Title cannot be empty');
    }
    goal.title = title.trim();
  }

  if (description !== undefined) {
    goal.description = description.trim();
  }

  if (completed !== undefined) {
    goal.completed = completed;
  }

  const updatedGoal = await goal.save();
  res.json({ success: true, data: updatedGoal });
});

/**
 * @desc    Delete a goal
 * @route   DELETE /api/goals/:id
 * @access  Private
 */
const deleteGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  if (goal.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to delete this goal');
  }

  await goal.deleteOne();
  res.json({ success: true, message: 'Goal removed', id: req.params.id });
});

/**
 * @desc    Toggle goal completed status (complete / uncomplete)
 * @route   PATCH /api/goals/:id/complete
 * @access  Private
 *
 * Flips completed: false → true or true → false.
 */
const toggleComplete = asyncHandler(async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  if (goal.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to update this goal');
  }

  goal.completed = !goal.completed;
  const updatedGoal = await goal.save();
  res.json({ success: true, data: updatedGoal });
});

export { getGoals, createGoal, updateGoal, deleteGoal, toggleComplete };
