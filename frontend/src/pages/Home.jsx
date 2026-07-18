/**
 * ============================================================
 * Home.jsx — Landing Page for the Todo App
 * ============================================================
 *
 * WHAT: Provides a welcoming landing page for new and returning users.
 *
 * WHY:  Helps users understand the product and navigate to login
 *       or registration quickly.
 *
 * HOW:  - Displays app features and call-to-action buttons
 *       - Uses navigation links for login/register routes
 *
 * CONNECTS TO:
 *   - App.jsx           → Route path '/'
 *   - React Router DOM  → Uses <a> links for navigation
 * ============================================================
 */

import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main className="page page-home">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Goal Management</span>
          <h1>Organize your day, conquer your goals.</h1>
          <p>
            Build powerful todo and goal workflows with a modern task manager
            designed for clarity, progress, and productivity.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="button button-primary">
              Get Started
            </Link>
            <Link to="/login" className="button button-secondary">
              Sign In
            </Link>
          </div>
        </div>

        <div className="hero-visual card glass-card">
          <div className="hero-visual-top">
            <span className="chip">Productivity</span>
            <span className="chip">Insights</span>
          </div>
          <div className="hero-card-body">
            <h2>Weekly progress</h2>
            <div className="stat-grid">
              <div>
                <p className="stat-title">Goals Completed</p>
                <p className="stat-number">18</p>
              </div>
              <div>
                <p className="stat-title">Pending Tasks</p>
                <p className="stat-number">5</p>
              </div>
            </div>
            <div className="progress-bar">
              <span style={{ width: '70%' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="feature-section">
        <h2>Why goal tracking matters</h2>
        <div className="feature-grid">
          <div className="feature-card card">
            <h3>Organize everything</h3>
            <p>Keep your goals, tasks, and deadlines in one beautiful workspace.</p>
          </div>
          <div className="feature-card card">
            <h3>Track progress</h3>
            <p>Stay motivated with completed counts, pending goal reminders, and more.</p>
          </div>
          <div className="feature-card card">
            <h3>Win every day</h3>
            <p>Create goals, mark progress, and celebrate momentum consistently.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
