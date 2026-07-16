/**
 * ============================================================
 * Navbar.jsx — Top Navigation Bar
 * ============================================================
 *
 * WHAT: Displays application branding, page links, and user actions.
 *
 * WHY:  The navbar provides consistent navigation across authenticated
 *       pages and improves usability for the user.
 *
 * HOW:  - Uses useAuth() to read user name and logout function
 *       - Uses React Router Links for navigation
 *       - Renders responsive actions for dashboard pages
 *
 * CONNECTS TO:
 *   - Dashboard.jsx      → Included at top of dashboard layout
 *   - Profile.jsx        → Enables quick access to profile page
 *   - useAuth.js         → Provides logout and user state
 * ============================================================
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLogOut, FiUser, FiList, FiMenu, FiX } from 'react-icons/fi';
import useAuth from '../../hooks/useAuth';
import ThemeToggle from '../ThemeToggle/ThemeToggle';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar card glass-card">
      <div className="navbar-brand">
        <Link to="/dashboard" className="navbar-logo">
          <span className="logo-mark">G</span>
          <span>GoalFlow</span>
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/dashboard" className="navbar-link">
          <FiList /> Dashboard
        </Link>
        <Link to="/profile" className="navbar-link">
          <FiUser /> Profile
        </Link>
      </div>

      <div className="navbar-actions">
        <ThemeToggle />
        <span className="navbar-user">{user?.name || 'Guest'}</span>
        <button className="button button-outline" onClick={handleLogout}>
          <FiLogOut /> Logout
        </button>
      </div>

      {/* Mobile menu toggle */}
      <button
        className="navbar-mobile-toggle"
        aria-label="Toggle menu"
        onClick={() => setMenuOpen((s) => !s)}
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

      {menuOpen && (
        <div className="navbar-mobile-menu">
          <Link to="/dashboard" className="navbar-mobile-link" onClick={() => setMenuOpen(false)}>
            <FiList /> Dashboard
          </Link>
          <Link to="/profile" className="navbar-mobile-link" onClick={() => setMenuOpen(false)}>
            <FiUser /> Profile
          </Link>
          <button className="button button-outline navbar-mobile-logout" onClick={handleLogout}>
            <FiLogOut /> Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
