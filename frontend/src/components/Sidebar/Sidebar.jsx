/**
 * ============================================================
 * Sidebar.jsx — Dashboard Navigation Sidebar
 * ============================================================
 *
 * WHAT: Displays a side navigation panel for dashboard pages.
 *
 * WHY:  Gives authenticated users quick access to major pages,
 *       plus a compact overview of the goal workspace.
 *
 * HOW:  - Uses Links for dashboard and profile navigation
 *       - Shows user's name and quick stats
 *       - Renders a compact card with summary items
 *
 * CONNECTS TO:
 *   - Dashboard.jsx      → Included as part of dashboard layout
 *   - useAuth.js         → Reads current user name
 *   - useGoals.js        → Shows total goals count in summary
 * ============================================================
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiUser, FiPlusCircle, FiTarget } from 'react-icons/fi';
import useAuth from '../../hooks/useAuth';
import useGoals from '../../hooks/useGoals';

const Sidebar = ({ onAddGoal }) => {
  const { user } = useAuth();
  const { goals } = useGoals();

  return (
    <aside className="sidebar card glass-card">
      <div className="sidebar-profile">
        <span className="sidebar-avatar">{user?.name?.charAt(0) || 'U'}</span>
        <div>
          <p className="sidebar-greeting">Hello,</p>
          <h2>{user?.name || 'User'}</h2>
        </div>
      </div>

      <nav className="sidebar-nav">
        <Link to="/dashboard" className="sidebar-link">
          <FiHome /> Dashboard
        </Link>
        <Link to="/profile" className="sidebar-link">
          <FiUser /> Profile
        </Link>
      </nav>

      <div className="sidebar-summary">
        <p className="summary-label">Momentum</p>
        <p className="summary-value">{goals.length}</p>
        <p className="summary-label" style={{ marginTop: '0.3rem' }}><FiTarget /> Active focus stream</p>
      </div>

      <button className="button button-primary button-block" onClick={onAddGoal}>
        <FiPlusCircle /> New goal
      </button>
    </aside>
  );
};

export default Sidebar;
