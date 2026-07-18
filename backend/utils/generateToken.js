/**
 * ============================================================
 * utils/generateToken.js — JWT Token Generator
 * ============================================================
 *
 * WHAT: Creates a signed JSON Web Token (JWT) for a user after
 *       successful register or login.
 *
 * WHY:  JWT lets the frontend prove "I am logged in" on every
 *       API request without sending email/password again. The
 *       token is stored in LocalStorage and sent in the
 *       Authorization header.
 *
 * HOW:  jsonwebtoken.sign() embeds the user's id in the payload,
 *       signs it with JWT_SECRET from .env, and sets expiry.
 *
 * CONNECTS TO:
 *   - .env                 → JWT_SECRET, JWT_EXPIRE
 *   - authController.js    → calls generateToken(user._id) on register/login
 *   - authMiddleware.js    → verifies token on protected routes
 *   - frontend authService → sends token as Bearer <token>
 * ============================================================
 */

import jwt from 'jsonwebtoken';

/**
 * generateToken — Build a JWT containing the user's MongoDB _id.
 *
 * @param {string} id — User's _id from MongoDB (ObjectId as string)
 * @returns {string} Signed JWT string sent to the client
 *
 * The client stores this token and sends:
 *   Authorization: Bearer <token>
 * on every protected request (goals API, GET /me).
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

export default generateToken;
