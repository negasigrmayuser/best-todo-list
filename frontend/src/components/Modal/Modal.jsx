/**
 * ============================================================
 * Modal.jsx — Reusable Modal Wrapper
 * ============================================================
 *
 * WHAT: Displays modal content inside a centered overlay.
 *
 * WHY:  Keeps modal layout and accessibility consistent for forms
 *       and dialogs across the application.
 *
 * HOW:  - Renders an overlay and dialog container
 *       - Calls onClose when the close button is clicked
 *       - Displays children inside the modal body
 *
 * CONNECTS TO:
 *   - GoalForm.jsx       → Wraps goal form in a modal
 *   - ConfirmDelete.jsx  → Can show confirmation dialogs
 * ============================================================
 */

import React from 'react';
import { FiX } from 'react-icons/fi';

const Modal = ({ title, children, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{title}</h2>
          </div>
          <button className="icon-button icon-button-close" onClick={onClose}>
            <FiX />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
