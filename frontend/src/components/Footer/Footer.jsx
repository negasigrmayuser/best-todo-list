/**
 * ============================================================
 * Footer.jsx — Page Footer Component
 * ============================================================
 *
 * WHAT: Displays a small footer for the app.
 *
 * WHY:  Adds polish to the interface and provides a place
 *       for copyright or version information.
 *
 * HOW:  - Renders a simple footer with static text
 *       - Can be extended later with links or company details
 *
 * CONNECTS TO:
 *   - App.jsx           → Can be used on all pages
 *   - Home.jsx          → Good place to show app footer
 * ============================================================
 */

import React from 'react';

const Footer = () => {
  return (
    <footer className="app-footer">
      <p>GoalFlow © {new Date().getFullYear()} — Built for modern productivity.</p>
    </footer>
  );
};

export default Footer;
