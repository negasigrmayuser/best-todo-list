/**
 * ============================================================
 * GoalCard.jsx — Single Goal Card
 * ============================================================
 *
 * WHAT: Renders a card for one goal item with actions.
 *
 * WHY:  Users need a compact way to view, update, complete,
 *       and delete goals from the list.
 *
 * HOW:  - Shows title, description, and status badges
 *       - Emits callbacks for edit/delete/toggle actions
 *       - Uses React Icons for polished controls
 *
 * CONNECTS TO:
 *   - Dashboard.jsx      → Renders list of goal cards
 *   - GoalContext.jsx    → Calls update/delete/toggle methods
 * ============================================================
 */

import React from 'react';
import { FiEdit2, FiTrash2, FiCheckCircle, FiCircle, FiClock } from 'react-icons/fi';

const GoalCard = ({ goal, onEdit, onDelete, onToggle }) => {
  return (
    <article className={`goal-card card ${goal.completed ? 'goal-completed' : ''}`}>
      <div className="goal-card-content">
        <div className="goal-card-header">
          <h3>{goal.title}</h3>
          <span className={`goal-badge ${goal.completed ? 'badge-success' : 'badge-warning'}`}>
            {goal.completed ? 'Completed' : 'Pending'}
          </span>
        </div>

        <p className="goal-description">{goal.description || 'No description added yet.'}</p>

        <div className="goal-meta">
          <span><FiClock /> {new Date(goal.createdAt).toLocaleDateString()}</span>
          <span>{goal.updatedAt !== goal.createdAt ? 'Updated' : ''}</span>
        </div>
      </div>

      <div className="goal-card-actions">
        <button className="icon-button" onClick={onToggle}>
          {goal.completed ? <FiCircle /> : <FiCheckCircle />}
          {goal.completed ? 'Uncomplete' : 'Complete'}
        </button>
        <button className="icon-button" onClick={onEdit}>
          <FiEdit2 /> Edit
        </button>
        <button className="icon-button button-danger" onClick={onDelete}>
          <FiTrash2 /> Delete
        </button>
      </div>
    </article>
  );
};

export default GoalCard;
