/**
 * ============================================================
 * useAuth.js — Custom Hook for Authentication
 * ============================================================
 *
 * WHAT: Custom React hook that provides easy access to
 *       AuthContext values without repetitive boilerplate.
 *
 * WHY:  Instead of importing AuthContext and using useContext()
 *       in every component, we create a simple hook.
 *       Makes components cleaner and easier to read.
 *
 * HOW:  - useAuth() hook wraps useContext(AuthContext)
 *       - Returns all auth values from context
 *       - Components just do: const { user, login } = useAuth();
 *
 * USAGE: In any component:
 *
 *   import useAuth from '../hooks/useAuth';
 *
 *   export default function MyComponent() {
 *     const { user, token, login, logout } = useAuth();
 *     // Now use these values...
 *   }
 *
 * CONNECTS TO:
 *   - AuthContext.jsx    → Gets values from context
 *   - Login.jsx          → Uses useAuth() to access login function
 *   - Register.jsx       → Uses useAuth() to access register function
 *   - Dashboard.jsx      → Uses useAuth() to access user info
 *   - ProtectedRoute.jsx → Uses useAuth() to check if authenticated
 * ============================================================
 */

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * useAuth Hook
 *
 * @returns {object} - All values from AuthContext
 *
 * Returns: {
 *   user,                // Current user object
 *   token,               // JWT token
 *   loading,             // Is loading?
 *   error,               // Error message if any
 *   isAuthenticated,     // Is user logged in?
 *   register,            // Function to register
 *   login,               // Function to login
 *   logout,              // Function to logout
 *   setError,            // Function to set error
 * }
 */
const useAuth = () => {
  const context = useContext(AuthContext);

  // Throw error if hook is used outside of AuthProvider
  if (!context) {
    throw new Error(
      'useAuth() must be used within an <AuthProvider>. ' +
      'Make sure your component is wrapped by AuthProvider in App.jsx'
    );
  }

  return context;
};

export default useAuth;
