/**
 * ============================================================
 * EmptyState.jsx — Empty State Illustration & Message
 * ============================================================
 *
 * WHAT: Displays a friendly illustration and message when
 *       there are no goals to show.
 *
 * WHY:  Provides guidance and encourages the user to create
 *       their first goal rather than showing a blank screen.
 *
 * HOW:  - Receives message prop to show custom message
 *       - Renders a simple vector-style SVG illustration
 *
 * CONNECTS TO:
 *   - Dashboard.jsx      → Rendered when goal list is empty
 * ============================================================
 */

import React from 'react';

const EmptyState = ({ message = 'No items found.' }) => {
  return (
    <div className="empty-state card glass-card">
      <svg width="160" height="120" viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="20" width="140" height="80" rx="10" fill="#F1F5F9" stroke="#E2E8F0" />
        <path d="M30 60h100" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
        <circle cx="50" cy="60" r="6" fill="#E2E8F0" />
        <circle cx="70" cy="60" r="6" fill="#E2E8F0" />
        <circle cx="90" cy="60" r="6" fill="#E2E8F0" />
      </svg>

      <div className="empty-message">
        <h3>{message}</h3>
        <p>Start by adding a new goal — small steps lead to big progress.</p>
      </div>
    </div>
  );
};

export default EmptyState;
