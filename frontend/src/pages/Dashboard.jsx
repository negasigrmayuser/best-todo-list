/**
 * ============================================================
 * Dashboard.jsx — Main Goal Management Page
 * ============================================================
 *
 * WHAT: Displays user statistics, goal controls, goal list,
 *       and filters for managing tasks.
 *
 * WHY:  Acts as the central productivity workspace for the app.
 *       Users can view current goals, add new ones, and manage progress.
 *
 * HOW:  - Uses useAuth() for user data
 *       - Uses useGoals() for goal data and actions
 *       - Renders statistics cards, search, filter, and goal list
 *
 * CONNECTS TO:
 *   - GoalContext.jsx    → Loads goals and provides CRUD functions
 *   - useGoals.js        → Hook for goal state
 *   - components/        → Uses GoalCard, GoalForm, SearchBar, etc.
 *   - App.jsx            → Route path '/dashboard'
 * ============================================================
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useGoals from '../hooks/useGoals';
import GoalForm from '../components/GoalForm/GoalForm';
import GoalCard from '../components/GoalCard/GoalCard';
import SearchBar from '../components/SearchBar/SearchBar';
import Spinner from '../components/Spinner/Spinner';
import EmptyState from '../components/EmptyState/EmptyState';
import Navbar from '../components/Navbar/Navbar';
import Sidebar from '../components/Sidebar/Sidebar';
import Footer from '../components/Footer/Footer';

const Dashboard = () => {
  const { user } = useAuth();
  const {
    filteredGoals,
    loading,
    error,
    searchTerm,
    filterStatus,
    sortBy,
    createGoal,
    updateGoal,
    deleteGoal,
    toggleGoal,
    setSearchTerm,
    setFilterStatus,
    setSortBy,
    getStats,
  } = useGoals();

  const [selectedGoal, setSelectedGoal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = getStats();

  const handleEdit = (goal) => {
    setSelectedGoal(goal);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedGoal(null);
    setIsModalOpen(false);
  };

  return (
    <div className="page page-dashboard">
      <Navbar />
      <Sidebar onAddGoal={() => setIsModalOpen(true)} />
      <main className="dashboard-main">
        <section className="dashboard-header">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h1>Hi, {user?.name || 'there'}.</h1>
          <p className="section-copy">
            Manage your goals with clarity, track progress, and stay focused.
          </p>
        </div>

        <div className="dashboard-actions">
          <Link to="/profile" className="button button-secondary">
            Profile
          </Link>
          <button className="button button-primary" onClick={() => setIsModalOpen(true)}>
            Add Goal
          </button>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card card glass-card">
          <small>Total Goals</small>
          <h2>{stats.total}</h2>
        </div>
        <div className="stat-card card glass-card">
          <small>Completed</small>
          <h2>{stats.completed}</h2>
        </div>
        <div className="stat-card card glass-card">
          <small>Pending</small>
          <h2>{stats.pending}</h2>
        </div>
      </section>

      <section className="filter-panel card">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        <div className="filter-actions">
          <div className="select-group">
            <label>
              Filter
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="all">All</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
              </select>
            </label>
          </div>

          <div className="select-group">
            <label>
              Sort
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section className="goal-list-section">
        <div className="section-heading">
          <h2>Your goals</h2>
          <p>
            {stats.total} goals — {stats.completed} completed, {stats.pending} pending.
          </p>
        </div>

        {loading && <Spinner />}
        {error && <p className="message-error">{error}</p>}

        {!loading && filteredGoals.length === 0 && (
          <EmptyState message="No goals found. Add your first goal to get started." />
        )}

        <div className="goal-list">
          {filteredGoals.map((goal) => (
            <GoalCard
              key={goal._id}
              goal={goal}
              onEdit={() => handleEdit(goal)}
              onDelete={() => deleteGoal(goal._id)}
              onToggle={() => toggleGoal(goal._id)}
            />
          ))}
        </div>
      </section>

        {isModalOpen && (
          <GoalForm
            initialGoal={selectedGoal}
            onClose={handleCloseModal}
            onSubmit={async (title, description) => {
              const succeeded = selectedGoal
                ? await updateGoal(selectedGoal._id, title, description)
                : await createGoal(title, description);

              if (succeeded) {
                handleCloseModal();
              }
            }}
          />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
