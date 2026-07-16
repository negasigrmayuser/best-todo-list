/**
 * ============================================================
 * NotFound.jsx — 404 Page
 * ============================================================
 *
 * WHAT: Displays a friendly message when a route is not found.
 *
 * WHY:  Keeps user experience polished when they navigate to a
 *       missing URL or mistype a path.
 *
 * HOW:  - Renders a simple 404 error message
 *       - Includes a link back to the homepage
 *
 * CONNECTS TO:
 *   - App.jsx           → Route path '*'
 * ============================================================
 */

import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <main className="page page-notfound">
      <section className="card notfound-card glass-card">
        <h1>404</h1>
        <p>We couldn’t find that page.</p>
        <Link to="/" className="button button-primary">
          Go back home
        </Link>
      </section>
    </main>
  );
};

export default NotFound;
