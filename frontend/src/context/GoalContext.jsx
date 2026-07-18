/**
 * ============================================================
 * GoalContext.jsx — Global Goal/Todo State Management
 * ============================================================
 *
 * WHAT: Manages all goal-related state - list of goals,
 *       loading, filtering, sorting, and CRUD operations/.
 *
 * WHY:  Instead of fetching goals in every component,
 *       we centralize goal state here. All components
 *       can access the same goals without re-fetching.
 *
 * HOW:  - GoalContext provides goals, loading, error, and CRUD functions
 *       - GoalProvider wraps app in App.jsx
 *       - useGoals() hook retrieves context values
 *       - Automatically fetches user's goals on mount
 *
 * CONNECTS TO:
 *   - App.jsx            → Wraps app with GoalProvider
 *   - useGoals.js        → Custom hook to access this context
 *   - goalService.js     → API calls for goal endpoints
 *   - Dashboard.jsx      → Displays goals list
 *   - GoalForm.jsx       → Creates/edits goals
 * ============================================================
 */

import React, { createContext, useState, useEffect, useCallback } from 'react';
import goalService from '../services/goalService';
import useAuth from '../hooks/useAuth';
import { toast } from 'react-toastify';

// Create the context
export const GoalContext = createContext();

/**
 * GoalProvider Component
 *
 * Wraps the entire app and provides goal state
 * to all child components via Context.
 */
export const GoalProvider = ({ children }) => {
  // State management for goals
  const [goals, setGoals] = useState([]);                  // Array of goal objects
  const [loading, setLoading] = useState(false);           // Loading state for API calls
  const [error, setError] = useState(null);                // Error messages
  const [filteredGoals, setFilteredGoals] = useState([]);  // Goals after filtering/sorting
  const [searchTerm, setSearchTerm] = useState('');        // Search query
  const [filterStatus, setFilterStatus] = useState('all'); // Filter: 'all', 'completed', 'pending'
  const [sortBy, setSortBy] = useState('newest');          // Sort: 'newest', 'oldest', 'completed', 'pending'

  /**
   * Fetch Goals from Backend
   *
   * Called on component mount and after CRUD operations.
   * Retrieves all goals for the authenticated user.
   */
  const { isAuthenticated, loading: authLoading } = useAuth();

  const fetchGoals = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Call backend GET /api/goals
      const response = await goalService.getGoals();

      if (response?.data?.success) {
        const fetchedGoals = response.data?.data ?? response.data;
        setGoals(Array.isArray(fetchedGoals) ? fetchedGoals : []);
      }
    } catch (err) {
      const status = err.response?.status;
      const errorMessage = err.response?.data?.message || 'Failed to fetch goals';

      // If unauthorized, do not spam the console — user is not logged in yet
      if (status === 401) {
        // Clear local goals when unauthenticated
        setGoals([]);
        return;
      }

      setError(errorMessage);
      toast.error(errorMessage);
      console.error('Fetch goals error:', errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * useEffect: Fetch goals on component mount
   *
   * Runs once when component mounts.
   * Automatically loads user's goals when app starts.
   */
  // Only fetch goals after auth status is resolved and user is authenticated
  useEffect(() => {
    if (authLoading) return; // wait until auth check finishes

    if (isAuthenticated) {
      fetchGoals();
    } else {
      // Ensure goals are empty for anonymous users
      setGoals([]);
    }
  }, [authLoading, isAuthenticated, fetchGoals]);

  /**
   * useEffect: Apply filtering and sorting
   *
   * Runs whenever goals, searchTerm, filterStatus, or sortBy changes.
   * Updates filteredGoals array based on current filters and sort.
   */
  useEffect(() => {
    let result = [...goals];

    // 1. SEARCH: Filter by search term in title or description
    if (searchTerm.trim()) {
      result = result.filter((goal) => {
        const search = searchTerm.toLowerCase();
        return (
          goal.title.toLowerCase().includes(search) ||
          (goal.description && goal.description.toLowerCase().includes(search))
        );
      });
    }

    // 2. FILTER: By completion status
    if (filterStatus === 'completed') {
      result = result.filter((goal) => goal.completed === true);
    } else if (filterStatus === 'pending') {
      result = result.filter((goal) => goal.completed === false);
    }
    // If 'all', no filtering needed

    // 3. SORT: By date or status
    result.sort((a, b) => {
      if (sortBy === 'newest') {
        // Newest first (most recent createdAt)
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else if (sortBy === 'oldest') {
        // Oldest first (least recent createdAt)
        return new Date(a.createdAt) - new Date(b.createdAt);
      } else if (sortBy === 'completed') {
        // Completed goals first
        return b.completed - a.completed;
      } else if (sortBy === 'pending') {
        // Pending goals first
        return a.completed - b.completed;
      }
      return 0;
    });

    setFilteredGoals(result);
  }, [goals, searchTerm, filterStatus, sortBy]);

  /**
   * Create New Goal
   *
   * @param {string} title - Goal title
   * @param {string} description - Goal description
   * @returns {boolean} - Success or failure
   *
   * Calls backend to create goal, updates local state if successful.
   */
  const createGoal = async (title, description) => {
    try {
      setError(null);

      // Call backend POST /api/goals
      const response = await goalService.createGoal(title, description);

      if (response?.data?.success) {
        const createdGoal = response.data?.data ?? response.data;

        if (createdGoal) {
          setGoals((prevGoals) => [createdGoal, ...prevGoals]);
          toast.success('Goal added');
          return true;
        }
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to create goal';
      setError(errorMessage);
      toast.error(errorMessage);
      console.error('Create goal error:', errorMessage);
      return false; // Failure
    }
  };

  /**
   * Update Goal
   *
   * @param {string} id - Goal ID
   * @param {string} title - Updated title
   * @param {string} description - Updated description
   * @returns {boolean} - Success or failure
   *
   * Calls backend to update goal, updates local state if successful.
   */
  const updateGoal = async (id, title, description) => {
    try {
      setError(null);

      // Call backend PUT /api/goals/:id
      const response = await goalService.updateGoal(id, title, description);

      if (response?.data?.success) {
        const updatedGoal = response.data?.data ?? response.data;
        setGoals((prevGoals) => prevGoals.map((goal) =>
          goal._id === id ? updatedGoal : goal
        ));
        toast.success('Goal updated');
        return true;
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to update goal';
      setError(errorMessage);
      console.error('Update goal error:', errorMessage);
      return false; // Failure
    }
  };

  /**
   * Delete Goal
   *
   * @param {string} id - Goal ID
   * @returns {boolean} - Success or failure
   *
   * Calls backend to delete goal, removes from local state if successful.
   */
  const deleteGoal = async (id) => {
    try {
      setError(null);

      // Call backend DELETE /api/goals/:id
      const response = await goalService.deleteGoal(id);

      if (response?.data?.success) {
        setGoals((prevGoals) => prevGoals.filter((goal) => goal._id !== id));
        toast.success('Goal deleted');
        return true;
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to delete goal';
      setError(errorMessage);
      console.error('Delete goal error:', errorMessage);
      return false; // Failure
    }
  };

  /**
   * Toggle Goal Completion Status
   *
   * @param {string} id - Goal ID
   * @returns {boolean} - Success or failure
   *
   * Marks goal as complete/incomplete.
   * Calls backend PATCH /api/goals/:id/complete
   */
  const toggleGoal = async (id) => {
    try {
      setError(null);

      // Call backend PATCH /api/goals/:id/complete
      const response = await goalService.toggleGoal(id);

      if (response?.data?.success) {
        const updatedGoal = response.data?.data ?? response.data;
        setGoals((prevGoals) => prevGoals.map((goal) =>
          goal._id === id ? updatedGoal : goal
        ));
        toast.success('Goal status updated');
        return true;
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to toggle goal';
      setError(errorMessage);
      console.error('Toggle goal error:', errorMessage);
      return false; // Failure
    }
  };

  /**
   * Get Statistics
   *
   * @returns {object} - { total, completed, pending }
   *
   * Calculates goal statistics.
   */
  const getStats = () => {
    const total = goals.length;
    const completed = goals.filter((goal) => goal.completed).length;
    const pending = total - completed;

    return { total, completed, pending };
  };

  /**
   * Context Value
   *
   * All data and functions available to components via useGoals() hook
   */
  const value = {
    // State
    goals,                     // All goals
    filteredGoals,             // Goals after filtering/sorting
    loading,                   // Is loading?
    error,                     // Error message if any
    searchTerm,                // Current search query
    filterStatus,              // Current filter (all/completed/pending)
    sortBy,                    // Current sort (newest/oldest/completed/pending)

    // Functions
    fetchGoals,                // Refresh goals from backend
    createGoal,                // Create new goal
    updateGoal,                // Update existing goal
    deleteGoal,                // Delete goal
    toggleGoal,                // Toggle completion status
    getStats,                  // Get goal statistics

    // Setters for filters/search
    setSearchTerm,             // Update search query
    setFilterStatus,           // Update filter
    setSortBy,                 // Update sort
    setError,                  // Manual error setter
  };

  return (
    <GoalContext.Provider value={value}>
      {children}
    </GoalContext.Provider>
  );
};
