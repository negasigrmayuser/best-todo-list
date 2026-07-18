/**
 * ============================================================
 * App.jsx — Main Application Shell
 * ============================================================
 *
 * WHAT: Sets up routing, context providers, global styles,
 *       and UI wrappers for the entire frontend.
 *
 * WHY:  This is the central root component for React.
 *       It wires together authentication, goal state,
 *       routes, and notifications.
 *
 * HOW:  - Wraps the app with AuthProvider and GoalProvider
 *       - Configures React Router routes
 *       - Uses ProtectedRoute for secure pages
 *       - Displays global toast notifications
 *
 * CONNECTS TO:
 *   - main.jsx          → Mounts App into the DOM
 *   - AuthContext.jsx   → Provides auth state
 *   - GoalContext.jsx   → Provides goal state
 *   - Pages and components referenced in routes
 * ============================================================
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import { GoalProvider } from './context/GoalContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import './styles/global.css';

const App = () => {
  return (
    <AuthProvider>
      <GoalProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          pauseOnHover
          draggable
          theme="light"
        />
      </GoalProvider>
    </AuthProvider>
  );
};

export default App;
