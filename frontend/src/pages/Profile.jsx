/**
 * ============================================================
 * Profile.jsx — User Profile Page
 * ============================================================
 *
 * WHAT: Displays current user details and logout action.
 *
 * WHY:  Enables users to confirm account details and sign out.
 *
 * HOW:  - Uses useAuth() for current user and logout
 *       - Shows name, email, and account stats
 *       - Provides a logout button
 *
 * CONNECTS TO:
 *   - AuthContext.jsx   → Provides user and logout function
 *   - App.jsx           → Route path '/profile'
 * ============================================================
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <main className="page page-profile">
      <section className="card profile-card glass-card">
        <div className="profile-header">
          <div>
            <span className="eyebrow">Account</span>
            <h1>Profile</h1>
            <p>View your details and sign out securely.</p>
          </div>
        </div>

        <div className="profile-details">
          <div className="detail-row">
            <span>Name</span>
            <strong>{user?.name}</strong>
          </div>
          <div className="detail-row">
            <span>Email</span>
            <strong>{user?.email}</strong>
          </div>
        </div>

        <button className="button button-danger" onClick={handleLogout}>
          Log out
        </button>
      </section>
    </main>
  );
};

export default Profile;
