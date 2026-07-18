/**
 * ============================================================
 * middleware/errorMiddleware.js — Global Error Handler
 * ============================================================
 *
 * WHAT: Express middleware that catches ALL errors thrown in
 *       routes/controllers and sends a consistent JSON response.
 *
 * WHY:  Without this, unhandled errors crash the server or return
 *       ugly HTML. Controllers can `throw new Error('message')` and
 *       this middleware formats the response for the frontend.
 *
 * HOW:  Four middleware functions registered in server.js IN ORDER:
 *       1. notFound   — 404 when no route matches
 *       2. errorHandler — catches errors, sends { message, stack? }
 *
 * CONNECTS TO:
 *   - server.js           → app.use(notFound) then app.use(errorHandler)
 *   - authController.js   → throws errors (e.g. invalid credentials)
 *   - goalController.js   → throws errors (e.g. goal not found)
 *   - authMiddleware.js   → throws 401 errors
 *   - frontend toast      → displays error.response.data.message
 * ============================================================
 */

/**
 * notFound — Runs when no route matched the request URL.
 *
 * Creates an Error with status 404 and passes it to errorHandler
 * via next(error). Express error middleware has 4 params: (err, req, res, next).
 */
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

/**
 * errorHandler — Central handler for all thrown/passed errors.
 *
 * @param {Error} err — Error object (may include statusCode from res.status())
 * @param {req} req
 * @param {res} res
 * @param {next} next
 *
 * Uses res.statusCode if set (e.g. 401, 404), otherwise 500.
 * In development, includes stack trace for debugging.
 */
const errorHandler = (err, req, res, next) => {
  // If status was set before throw (e.g. res.status(401); throw ...), use it
  // Otherwise default to 500 Internal Server Error
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode);

  res.json({
    message: err.message,
    // Stack trace only in development — never expose in production
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

export { notFound, errorHandler };
