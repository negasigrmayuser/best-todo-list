/**
 * ============================================================
 * authService.js — Authentication API Service
 * ============================================================
 *
 * WHAT: Axios instance and functions for all auth API calls.
 *       Makes POST requests to backend /api/users/ endpoints.
 *
 * WHY:  Centralizes all auth API logic in one place.
 *       Automatically adds JWT token to Authorization header.
 *       Handles errors consistently.
 *
 * HOW:  - Creates axios instance with base URL
 *       - Exports functions: register(), login(), getCurrentUser()
 *       - AuthContext uses these functions
 *       - Interceptor adds token to every request header
 *
 * CONNECTS TO:
 *   - AuthContext.jsx    → Uses register(), login(), getCurrentUser()
 *   - backend server.js  → POST /api/users/register
 *                        → POST /api/users/login
 *                        → GET /api/users/me
 * ============================================================
 */

import axios from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? 'https://negabro.onrender.com/api' : '/api');

/**
 * Create Axios Instance
 *
 * Base configuration for all authentication API calls.
 * Uses the environment variable VITE_API_URL when provided,
 * otherwise it defaults to the same-origin /api path.
 */
const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Axios Interceptor: Request
 *
 * Automatically adds JWT token to Authorization header
 * before every API request (if token exists in localStorage).
 *
 * This ensures protected routes receive valid credentials.
 */
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem('token');

    if (token) {
      // Add token to Authorization header
      // Format: "Bearer <token>"
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    // Request error handler
    return Promise.reject(error);
  }
);


/**
 * Axios Interceptor: Response
 *
 * Handles responses and errors from backend.
 * If token expires (401), automatically logs user out.
 */
api.interceptors.response.use(
  (response) => {
    // Successful response, return as-is
    return response;
  },
  (error) => {
    // Error response handler

    if (error.response?.status === 401) {
      // 401 Unauthorized = Token expired or invalid
      // Clear localStorage and redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

/**
 * Register New User
 *
 * @param {string} name - User's full name
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise} - Response from backend
 *
 * POST /api/users/register
 * Backend expects: { name, email, password }
 * Backend returns: { success, token, user }
 */
const register = (name, email, password) => {
  return api.post('/users/register', {
    name,
    email,
    password,
  });
};

/**
 * Login User
 *
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise} - Response from backend
 *
 * POST /api/users/login
 * Backend expects: { email, password }
 * Backend returns: { success, token, user }
 */
const login = (email, password) => {
  return api.post('/users/login', {
    email,
    password,
  });
};

/**
 * Get Current User
 *
 * @returns {Promise} - Response from backend
 *
 * GET /api/users/me
 * Backend expects: Authorization header with token
 * Backend returns: { success, user }
 *
 * Used to verify token is still valid and get user info.
 * Called on app load to restore session.
 */
const getCurrentUser = () => {
  return api.get('/users/me');
};

/**
 * Export all functions
 *
 * Usage in AuthContext:
 * const response = await authService.login(email, password);
 */
export default {
  register,
  login,
  getCurrentUser,
};
