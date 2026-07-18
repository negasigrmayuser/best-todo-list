/**
 * ============================================================
 * models/Goal.js — Goal (Todo) Mongoose Model
 * ============================================================
 *
 * WHAT: Defines how a single goal/todo is stored in MongoDB.
 *
 * WHY:  Users create, edit, complete, and delete goals. Each goal
 *       must belong to exactly one user so users never see each
 *       other's data.
 *
 * HOW:  Schema fields + reference to User + timestamps.
 *       Controllers query Goal with { user: req.user._id } so
 *       only the logged-in user's goals are returned.
 *
 * CONNECTS TO:
 *   - models/User.js       → user field stores User's _id
 *   - goalController.js    → CRUD operations on goals
 *   - goalRoutes.js        → protected API endpoints
 *   - frontend GoalContext → displays and manages goal list
 * ============================================================
 */

import mongoose from 'mongoose';

/**
 * Goal Schema — one document per goal in the "goals" collection.
 */
const goalSchema = mongoose.Schema(
  {
    // Reference to the User who owns this goal (required for security)
    // ObjectId links to User collection — populate() can fetch user details
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },

    // Short title shown on goal cards (e.g. "Learn React")
    title: {
      type: String,
      required: [true, 'Please add a goal title'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },

    // Optional longer description for the goal
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: '',
    },

    // false = pending, true = completed (toggle via PATCH /complete)
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    // createdAt = when goal was created, updatedAt = last edit time
    timestamps: true,
  }
);

/**
 * Index on user + createdAt — speeds up queries like:
 * "Get all goals for this user, sorted by newest first"
 */
goalSchema.index({ user: 1, createdAt: -1 });

// Export Goal model — MongoDB collection name will be "goals"
const Goal = mongoose.model('Goal', goalSchema);

export default Goal;
