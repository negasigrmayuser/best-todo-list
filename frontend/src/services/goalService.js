/**
 * ============================================================
 * goalService.js — Goal/Todo API Service
 * ============================================================
 *
 * WHAT: Axios instance and functions for all goal API calls.
 *       Makes requests to backend /api/goals/ endpoints.
 *
 * WHY:  Centralizes all goal API logic in one place.
 *       Automatically adds JWT token to Authorization header.
 *       Provides clean functions for CRUD operations.
 *
 * HOW:  - Creates axios instance with base URL
 *       - Exports functions: getGoals(), createGoal(), updateGoal(),
 *         deleteGoal(), toggleGoal()
 *       - GoalContext uses these functions
 *       - Interceptor adds token to every request header
 *
 * CONNECTS TO:
 *   - GoalContext.jsx    → Uses all goal functions
 *   - backend server.js  → GET /api/goals
 *                        → POST /api/goals
 *                        → PUT /api/goals/:id
 *                        → DELETE /api/goals/:id
 *                        → PATCH /api/goals/:id/complete
 * ============================================================
 */

import axios from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? 'https://negabro.onrender.com/api' : '/api');

/**
 * Create Axios Instance
 *
 * Base configuration for all goal API calls.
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
 * Protected routes will reject requests without valid token.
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
 * Get All Goals for Authenticated User
 *
 * @returns {Promise} - Response from backend
 *
 * GET /api/goals
 * Backend expects: Authorization header with token
 * Backend returns: { success, data: [goals] }
 *
 * Called when GoalContext mounts to load user's goals.
 */
const getGoals = () => {
  return api.get('/goals');
};

/**
 * Create New Goal
 *
 * @param {string} title - Goal title (required)
 * @param {string} description - Goal description (optional)
 * @returns {Promise} - Response from backend
 *
 * POST /api/goals
 * Backend expects: { title, description, user }
 * Backend returns: { success, data: newGoal }
 *
 * user is automatically extracted from JWT token on backend.
 */
const createGoal = (title, description = '') => {
  return api.post('/goals', {
    title,
    description,
  });
};

/**
 * Update Existing Goal
 *
 * @param {string} id - Goal ID (from MongoDB)
 * @param {string} title - Updated title
 * @param {string} description - Updated description
 * @returns {Promise} - Response from backend
 *
 * PUT /api/goals/:id
 * Backend expects: { title, description }
 * Backend returns: { success, data: updatedGoal }
 *
 * Backend verifies user owns this goal before updating.
 */
const updateGoal = (id, title, description = '') => {
  return api.put(`/goals/${id}`, {
    title,
    description,
  });
};

/**
 * Delete Goal
 *
 * @param {string} id - Goal ID (from MongoDB)
 * @returns {Promise} - Response from backend
 *
 * DELETE /api/goals/:id
 * Backend expects: Authorization header with token
 * Backend returns: { success, message }
 *
 * Backend verifies user owns this goal before deleting.
 */
const deleteGoal = (id) => {
  return api.delete(`/goals/${id}`);
};

/**
 * Toggle Goal Completion Status
 *
 * @param {string} id - Goal ID (from MongoDB)
 * @returns {Promise} - Response from backend
 *
 * PATCH /api/goals/:id/complete
 * Backend expects: Authorization header with token
 * Backend returns: { success, data: updatedGoal }
 *
 * Toggles completed: true ↔ false
 * Backend verifies user owns this goal before updating.
 */
const toggleGoal = (id) => {
  return api.patch(`/goals/${id}/complete`);
};

/**
 * Export all functions
 *
 * Usage in GoalContext:
 * const response = await goalService.getGoals();
 * const response = await goalService.createGoal(title, description);
 * etc.
 */
export default {
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal,
  toggleGoal,
};
