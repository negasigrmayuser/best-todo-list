/**
 * ============================================================
 * SearchBar.jsx — Search Input Component
 * ============================================================
 *
 * WHAT: Renders a search field to filter goals by title or description.
 *
 * WHY:  Search helps users find goals quickly, even when there are many.
 *
 * HOW:  - Uses value and onChange props
 *       - Calls onChange with new search value
 *       - Keeps presentation consistent across app
 *
 * CONNECTS TO:
 *   - Dashboard.jsx      → Controls search input for goal filtering
 * ============================================================
 */

import React from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchBar = ({ value, onChange }) => {
  return (
    <label className="search-bar">
      <FiSearch />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search goals..."
      />
    </label>
  );
};

export default SearchBar;
