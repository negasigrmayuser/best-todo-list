/**
 * ============================================================
 * GoalForm.jsx — Modal Form for Creating and Editing Goals
 * ============================================================
 *
 * WHAT: Renders a modal form for adding or updating a goal.
 *
 * WHY:  Keeps goal creation and editing in one reusable component
 *       with consistent behavior and styling.
 *
 * HOW:  - Accepts initialGoal to populate fields when editing
 *       - Validates title before submitting
 *       - Emits onSubmit with title/description values
 *       - Uses Modal component to stay accessible
 *
 * CONNECTS TO:
 *   - Dashboard.jsx      → Opens the form for create/edit
 *   - Modal.jsx          → Wraps the form with overlay UI
 * ============================================================
 */

import React, { useState, useEffect } from 'react';
import Modal from '../Modal/Modal';

const GoalForm = ({ initialGoal = null, onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialGoal) {
      setTitle(initialGoal.title);
      setDescription(initialGoal.description || '');
    }
  }, [initialGoal]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    setIsSubmitting(true);
    await onSubmit(title.trim(), description.trim());
    setIsSubmitting(false);
  };

  return (
    <Modal onClose={onClose} title={initialGoal ? 'Edit Goal' : 'Add New Goal'}>
      <form onSubmit={handleSubmit} className="form-grid goal-form">
        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What do you want to accomplish?"
            required
          />
        </label>

        <label>
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add details or context (optional)"
            rows="4"
          />
        </label>

        <div className="form-actions">
          <button type="button" className="button button-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="button button-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : initialGoal ? 'Update Goal' : 'Add Goal'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default GoalForm;
