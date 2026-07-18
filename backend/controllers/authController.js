/**
 * ============================================================
 * controllers/authController.js — Authentication Business Logic
 * ============================================================
 *
 * WHAT: Handles register, login, and "get current user" requests.
 *       Controllers receive req/res, talk to the User model, and
 *       return JSON — they do NOT define routes (that's in routes/).
 *
 * WHY:  Separates HTTP handling from routing (MVC pattern).
 *       All auth logic lives here so routes stay thin.
 *
 * HOW:
 *   registerUser → validate → create User → hash password (model) → JWT
 *   loginUser    → find by email → matchPassword → JWT
 *   getMe        → req.user already set by protect middleware
 *
 * CONNECTS TO:
 *   - models/User.js           → create, find, matchPassword
 *   - utils/generateToken.js   → JWT after register/login
 *   - authRoutes.js            → maps URLs to these functions
 *   - authMiddleware.js        → protect wraps getMe
 *   - frontend authService.js  → calls these API endpoints
 * ============================================================
 */

import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

/**
 * @desc    Register a new user
 * @route   POST /api/users/register
 * @access  Public
 *
 * Body: { name, email, password }
 * Returns: { _id, name, email, token }
 */
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  // --- Server-side validation (frontend also validates) ---
  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Please fill in all fields');
  }

  if (password.length < 6) {
    res.status(400);
    throw new Error('Password must be at least 6 characters');
  }

  // Check if email already registered
  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists with this email');
  }

  // Create user — password hashed automatically by User model pre-save hook
  const user = await User.create({
    name,
    email,
    password,
  });

  if (user) {
    res.status(201).json({
      success: true,
      token: generateToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

/**
 * @desc    Authenticate user and return token
 * @route   POST /api/users/login
 * @access  Public
 *
 * Body: { email, password }
 * Returns: { _id, name, email, token }
 */
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Please provide email and password');
  }

  // findOne + select password (normally excluded) for comparison
  const user = await User.findOne({ email });

  // matchPassword compares plain password with bcrypt hash
  if (user && (await user.matchPassword(password))) {
    res.json({
      success: true,
      token: generateToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

/**
 * @desc    Get logged-in user's profile
 * @route   GET /api/users/me
 * @access  Private (requires protect middleware)
 *
 * req.user is set by authMiddleware before this runs.
 * Returns: { _id, name, email }
 */
const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: {
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
    },
  });
});

export { registerUser, loginUser, getMe };
