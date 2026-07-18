/**
 * ============================================================
 * useGoals.js — Custom Hook for Goals/Todos
 * ============================================================
 *
 * WHAT: Custom React hook that provides easy access to
 *       GoalContext values without repetitive boilerplate.
 *
 * WHY:  Instead of importing GoalContext and using useContext()
 *       in every component, we create a simple hook.
 *       Makes components cleaner and easier to read.
 *
 * HOW:  - useGoals() hook wraps useContext(GoalContext)
 *       - Returns all goal values and functions from context
 *       - Components just do: const { goals, createGoal } = useGoals();
 *
 * USAGE: In any component:
 *
 *   import useGoals from '../hooks/useGoals';
 *
 *   export default function Dashboard() {
 *     const { goals, createGoal, deleteGoal, filteredGoals } = useGoals();
 *     // Now use these values and functions...
 *   }
 *
 * CONNECTS TO:
 *   - GoalContext.jsx    → Gets values from context
 *   - Dashboard.jsx      → Uses useGoals() to display goals
 *   - GoalCard.jsx       → Uses useGoals() to toggle/delete goal
 *   - GoalForm.jsx       → Uses useGoals() to create goal
 * ============================================================
 */

import { useContext } from 'react';
import { GoalContext } from '../context/GoalContext';

/**
 * useGoals Hook
 *
 * @returns {object} - All values from GoalContext
 *
 * Returns: {
 *   goals,               // All goals array
 *   filteredGoals,       // Goals after filtering/sorting
 *   loading,             // Is loading?
 *   error,               // Error message if any
 *   searchTerm,          // Current search query
 *   filterStatus,        // Current filter (all/completed/pending)
 *   sortBy,              // Current sort (newest/oldest/completed/pending)
 *   fetchGoals,          // Refresh goals from backend
 *   createGoal,          // Create new goal
 *   updateGoal,          // Update existing goal
 *   deleteGoal,          // Delete goal
 *   toggleGoal,          // Toggle completion status
 *   getStats,            // Get goal statistics
 *   setSearchTerm,       // Update search query
 *   setFilterStatus,     // Update filter
 *   setSortBy,           // Update sort
 *   setError,            // Set error message
 * }
 */
const useGoals = () => {
  const context = useContext(GoalContext);

  // Throw error if hook is used outside of GoalProvider
  if (!context) {
    throw new Error(
      'useGoals() must be used within a <GoalProvider>. ' +
      'Make sure your component is wrapped by GoalProvider in App.jsx'
    );
  }

  return context;
};

export default useGoals;
