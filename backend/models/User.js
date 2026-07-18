/**
 * ============================================================
 * models/User.js — User Mongoose Model
 * ============================================================
 *
 * WHAT: Defines the shape of a User document in MongoDB and
 *       how passwords are hashed before saving.
 *
 * WHY:  Every registered user needs a consistent schema (name,
 *       email, password). Mongoose validates data and maps
 *       JavaScript objects to MongoDB documents.
 *
 * HOW:  Schema → pre-save hook hashes password → Model exported
 *       for controllers to create/find users.
 *
 * CONNECTS TO:
 *   - authController.js  → register, login, getMe
 *   - models/Goal.js     → goals reference user via ObjectId
 *   - authMiddleware.js  → attaches user to req after JWT verify
 * ============================================================
 */

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

/**
 * User Schema — fields stored for each user in the "users" collection.
 */
const userSchema = mongoose.Schema(
  {
    // Display name shown in dashboard welcome message
    name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },

    // Unique login identifier — used to find user on login
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },

    // Stored hashed — never plain text (see pre-save hook below)
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: [6, 'Password must be at least 6 characters'],
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

/**
 * Pre-save middleware — runs BEFORE a new user document is saved.
 *
 * WHY: Passwords must be hashed with bcrypt before hitting the database.
 *      We only re-hash when password field was modified (e.g. on register,
 *      not on every profile update unless password changed).
 */
userSchema.pre('save', async function (next) {
  // "this" refers to the current user document being saved
  if (!this.isModified('password')) {
    return next();
  }

  // Generate salt (random data) and hash the plain password
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

/**
 * matchPassword — Compare plain-text password with stored hash.
 *
 * Used during login: user types password, we compare to DB hash.
 *
 * @param {string} enteredPassword — Password from login form
 * @returns {Promise<boolean>} — true if passwords match
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Create and export the User model (collection name: "users")
const User = mongoose.model('User', userSchema);

export default User;
