/**
 * ============================================================
 * Spinner.jsx — Loading Indicator
 * ============================================================
 *
 * WHAT: Displays a loading spinner while async content loads.
 *
 * WHY:  Improves user experience by signaling that data
 *       is being fetched or processed.
 *
 * HOW:  - Renders an animated spinner with text
 *       - Used anywhere the app needs to show loading state
 *
 * CONNECTS TO:
 *   - Dashboard.jsx      → Shows while goals are loading
 *   - ProtectedRoute.jsx → Can show while auth is checking
 * ============================================================
 */

import React from 'react';

const Spinner = () => {
  return (
    <div className="spinner-wrapper">
      <div className="spinner" />
      <p>Loading your goals...</p>
    </div>
  );
};

export default Spinner;
