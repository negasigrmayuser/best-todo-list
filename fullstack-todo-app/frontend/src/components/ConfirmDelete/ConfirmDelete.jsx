/**
 * ============================================================
 * ConfirmDelete.jsx — Confirmation Dialog for Destructive Actions
 * ============================================================
 *
 * WHAT: Shows a modal asking the user to confirm deletion.
 *
 * WHY:  Prevents accidental loss of user data by requiring an
 *       explicit confirmation before deleting a goal.
 *
 * HOW:  - Uses Modal wrapper for consistent layout
 *       - Emits onConfirm when user accepts
 *       - Emits onCancel when user cancels
 *
 * CONNECTS TO:
 *   - GoalCard.jsx       — Triggered when user clicks delete
 *   - Dashboard.jsx      — Calls deleteGoal() on confirm
 * ============================================================
 */

import React from 'react';
import Modal from '../Modal/Modal';

const ConfirmDelete = ({ title = 'Delete goal?', onConfirm, onCancel }) => {
  return (
    <Modal title={title} onClose={onCancel}>
      <div className="confirm-body">
        <p>Are you sure you want to delete this goal? This action cannot be undone.</p>
        <div className="confirm-actions">
          <button className="button button-outline" onClick={onCancel}>
            Cancel
          </button>
          <button className="button button-danger" onClick={onConfirm}>
            Yes, delete
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDelete;
