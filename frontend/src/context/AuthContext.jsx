/**
 * ============================================================
 * AuthContext.jsx — Global Authentication State Management
 * ============================================================
 *
 * WHAT: Manages user login, registration, logout, and
 *       authentication state across the entire application.
 *
 * WHY:  Instead of prop-drilling auth data through every
 *       component, we use React Context to make it globally
 *       available. Every component can access user & auth status.
 *
 * HOW:  - AuthContext provides user, token, loading, error
 *       - AuthProvider wraps the entire app in App.jsx
 *       - useAuth() hook retrieves context values
 *
 * CONNECTS TO:
 *   - App.jsx            → Wraps entire app with AuthProvider
 *   - useAuth.js         → Custom hook to access this context
 *   - authService.js     → API calls for auth endpoints
 *   - Login.jsx          → Uses context to store token
 *   - Dashboard.jsx      → Accesses user info from context
 * ============================================================
 */

import React, { createContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import { toast } from 'react-toastify';

// Create the context
export const AuthContext = createContext();

/**
 * AuthProvider Component
 *
 * Wraps the entire app and provides authentication state
 * to all child components via Context.
 */
export const AuthProvider = ({ children }) => {
  // State management for authentication
  const [user, setUser] = useState(null);                    // Currently logged-in user
  const [token, setToken] = useState(null);                  // JWT token from backend
  const [loading, setLoading] = useState(true);              // Loading state for async operations
  const [error, setError] = useState(null);                  // Error messages
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Is user logged in?

  /**
   * useEffect: Check if user is already logged in on app load
   *
   * Runs once when component mounts.
   * Checks localStorage for existing token from previous session.
   * If token exists, validate it with backend.
   */
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        // Get token from localStorage (saved after login)
        const storedToken = localStorage.getItem('token');

        if (storedToken) {
          // Token exists, set it in state
          setToken(storedToken);

          // Verify token is still valid by calling /api/users/me
          // authService automatically adds token to Authorization headertg
          const response = await authService.getCurrentUser();

          if (response.data.success) {
            const currentUser = response.data.user ?? {
              _id: response.data._id,
              name: response.data.name,
              email: response.data.email,
            };
            // Token is valid, user is authenticated
            setUser(currentUser);
            setIsAuthenticated(true);
          } else {
            // Token invalid, clear everything
            localStorage.removeItem('token');
            setToken(null);
            setIsAuthenticated(false);
          }
        }
      } catch (err) {
        // Error occurred (network, server error, etc.)
        console.error('Auth check failed:', err.message);
        localStorage.removeItem('token');
        setToken(null);
        setIsAuthenticated(false);
      } finally {
        // Done loading, regardless of success or failure
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []); // Empty dependency array = run only once on mount

  /**
   * Register Function
   *
   * @param {string} name - User's full name
   * @param {string} email - User's email
   * @param {string} password - User's password
   * @returns {boolean} - Success or failure
   *
   * Calls backend to register new user, stores token if successful.
   */
  const register = async (name, email, password) => {
    try {
      setLoading(true);
      setError(null);

      // Call backend POST /api/users/register
      const response = await authService.register(name, email, password);

      if (response.data.success) {
        // Registration successful
        const newToken = response.data.token;
        const newUser = response.data.user ?? {
          _id: response.data._id,
          name: response.data.name,
          email: response.data.email,
        };

        // Store token in localStorage for persistence
        localStorage.setItem('token', newToken);

        // Update React state
        setToken(newToken);
        setUser(newUser);
        setIsAuthenticated(true);

        toast.success('Account created — welcome!');

        return true; // Success
      }
    } catch (err) {
      // Handle errors
      const errorMessage = err.response?.data?.message || 'Registration failed';
      setError(errorMessage);
      toast.error(errorMessage);
      console.error('Registration error:', errorMessage);
      return false; // Failure
    } finally {
      setLoading(false);
    }
  };

  /**
   * Login Function
   *
   * @param {string} email - User's email
   * @param {string} password - User's password
   * @returns {boolean} - Success or failure
   *
   * Calls backend to verify credentials, stores token if successful.
   */
  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);

      // Call backend POST /api/users/login
      const response = await authService.login(email, password);

      if (response.data.success) {
        // Login successful
        const newToken = response.data.token;
        const newUser = response.data.user ?? {
          _id: response.data._id,
          name: response.data.name,
          email: response.data.email,
        };

        // Store token in localStorage for persistence
        localStorage.setItem('token', newToken);

        // Update React state
        setToken(newToken);
        setUser(newUser);
        setIsAuthenticated(true);

        toast.success('Signed in successfully');

        return true; // Success
      }
    } catch (err) {
      // Handle errors
      const errorMessage = err.response?.data?.message || 'Login failed';
      setError(errorMessage);
      toast.error(errorMessage);
      console.error('Login error:', errorMessage);
      return false; // Failure
    } finally {
      setLoading(false);
    }
  };

  /**
   * Logout Function
   *
   * Clears user data from state and localStorage.
   * User is redirected to login page by ProtectedRoute component.
   */
  const logout = () => {
    // Clear localStorage
    localStorage.removeItem('token');

    // Clear React state
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
    toast.info('Signed out');
  };

  /**
   * Context Value
   *
   * All data and functions available to components via useAuth() hook
   */
  const value = {
    user,                    // Current user object
    token,                   // JWT token
    loading,                 // Is loading?
    error,                   // Error message if any
    isAuthenticated,         // Is user logged in?
    register,                // Function to register new user
    login,                   // Function to login
    logout,                  // Function to logout
    setError,                // Manual error setter
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
