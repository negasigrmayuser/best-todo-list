/**
 * ============================================================
 * ProtectedRoute.jsx — Route Guard for Authenticated Pages
 * ============================================================
 *
 * WHAT: Ensures only authenticated users can access certain pages.
 *
 * WHY:  If a user is not logged in, they should be redirected
 *       to the login page instead of seeing protected content.
 *
 * HOW:  - Reads auth status from AuthContext via useAuth()
 *       - If authenticated, renders child component
 *       - If not authenticated, redirects to /login
 *
 * CONNECTS TO:
 *   - App.jsx            → Wraps dashboard/profile routes
 *   - useAuth.js         → Reads authentication state
 * ============================================================
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  // While auth status is loading, do not render the protected route yet.
  if (loading) {
    return <div className="page-loader">Loading...</div>;
  }

  // If user is authenticated, render the protected page
  if (isAuthenticated) {
    return children;
  }

  // Otherwise redirect to the login page
  return <Navigate to="/login" replace />;
};

export default ProtectedRoute;
