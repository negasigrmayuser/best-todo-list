/**
 * ============================================================
 * server.js — Express Application Entry Point
 * ============================================================
 *
 * WHAT: Starts the backend server — connects MongoDB, configures
 *       Express middleware, mounts API routes, and listens on PORT.
 *
 * WHY:  This is the main file npm start runs. Everything else
 *       (routes, controllers, models) plugs into this file.
 *
 * HOW:  Load env → connect DB → create app → middleware → routes
 *       → error handlers → listen
 *
 * CONNECTS TO:
 *   - config/db.js           → MongoDB connection
 *   - routes/authRoutes.js   → /api/users/*
 *   - routes/goalRoutes.js   → /api/goals/*
 *   - middleware/errorMiddleware.js → 404 + global errors
 *   - .env                   → PORT, CLIENT_URL, MONGO_URI, etc.
 * ============================================================
 */

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import goalRoutes from './routes/goalRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Load variables from .env into process.env (must run before connectDB)
dotenv.config();

// Connect to MongoDB — exits process if connection fails
connectDB();

// Create Express application instance
const app = express();

/**
 * --- Global Middleware ---
 * Runs on every incoming request before route handlers.
 */

// Allow frontend origins to call this API
const configuredOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((url) => url.trim())
  .filter(Boolean);

const isAllowedOrigin = (origin) => {
  if (!origin) return true;

  if (configuredOrigins.includes(origin)) return true;

  return /https:\/\/.*\.vercel\.app$/i.test(origin) || /https:\/\/.*\.netlify\.app$/i.test(origin);
};

app.use(
  cors({
    origin: (origin, callback) => {
      if (isAllowedOrigin(origin)) {
        return callback(null, true);
      }

      return callback(new Error('CORS policy: This origin is not allowed'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With'],
    credentials: true,
    optionsSuccessStatus: 200,
  })
);

// Security headers
app.use(helmet());

// Rate limiter to protect API from brute-force and DDoS attacks
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // limit each IP to 200 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply rate limiter to all API routes
app.use('/api/', apiLimiter);

// HTTP request logging (morgan) - concise dev format
app.use(morgan('dev'));

// Additional request/response logger for origin and timing
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    // Some requests (same-origin navigations, curl, or proxied requests)
    // may not include an `Origin` header. Fall back to Referer, Host
    // or the client IP so logs are more informative.
    const origin = req.get('origin') || req.get('referer') || req.headers.host || req.ip || 'unknown';
    console.log(
      `[${new Date().toISOString()}] ${req.ip} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms - origin: ${origin}`
    );
  });
  next();
});

// Parse JSON request bodies (req.body for POST/PUT)
app.use(express.json());

// Parse URL-encoded form data
app.use(express.urlencoded({ extended: false }));

// Optional: parse cookies if we use cookie-based auth later
app.use(cookieParser());

/**
 * --- API Routes ---
 * Prefix groups related endpoints under /api/*
 */
app.use('/api/users', authRoutes);
app.use('/api/goals', goalRoutes);

/**
 * Root health check — useful to verify server is running
 * GET http://localhost:5000/api/health
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Goal Management API is running' });
});

// Single debug route that reports request headers and auth state
app.get('/api/debug', (req, res) => {
  const info = {
    ok: true,
    time: new Date().toISOString(),
    method: req.method,
    path: req.originalUrl,
    origin: req.get('origin') || req.get('referer') || req.headers.origin || null,
    headers: {
      authorization: req.headers.authorization || null,
      cookie: req.headers.cookie || null,
    },
    authorized: false,
    userId: null,
  };

  const authHeader = req.headers.authorization;
  const tokenFromCookie = req.cookies?.token;

  try {
    let token = null;
    if (authHeader && authHeader.startsWith('Bearer')) {
      token = authHeader.split(' ')[1];
    } else if (tokenFromCookie) {
      token = tokenFromCookie;
    }

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      info.authorized = true;
      info.userId = decoded.id;
    }
  } catch (err) {
    // invalid token — authorized remains false
    info.tokenError = err.message;
  }

  res.json(info);
});

/**
 * Debug route — returns useful request information for troubleshooting
 * - headers
 * - origin
 * - whether a valid JWT was provided (Authorization header or cookie)
 */
app.get('/api/debug', (req, res) => {
  const info = {
    ok: true,
    time: new Date().toISOString(),
    method: req.method,
    path: req.originalUrl,
    origin: req.get('origin') || req.headers.origin || null,
    headers: {
      authorization: req.headers.authorization || null,
      cookie: req.headers.cookie || null,
    },
    authorized: false,
    userId: null,
  };

  const authHeader = req.headers.authorization;
  const tokenFromCookie = req.cookies?.token;

  try {
    let token = null;
    if (authHeader && authHeader.startsWith('Bearer')) {
      token = authHeader.split(' ')[1];
    } else if (tokenFromCookie) {
      token = tokenFromCookie;
    }

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      info.authorized = true;
      info.userId = decoded.id;
    }
  } catch (err) {
    // invalid token — authorized remains false
    info.tokenError = err.message;
  }

  res.json(info);
});

/**
 * --- Error Handling (must be AFTER all routes) ---
 */
app.use(notFound);
app.use(errorHandler);

// Start listening for HTTP requests
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server is runing http://localhost:${PORT}`);
});
