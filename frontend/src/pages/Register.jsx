/**
 * ============================================================
 * Register.jsx — User Registration Page
 * ============================================================
 *
 * WHAT: Allows new users to create an account with name, email,
 *       password, and confirm password fields.
 *
 * WHY:  User registration is required before accessing protected
 *       goal management features.
 *
 * HOW:  - Validates all form fields before submitting
 *       - Ensures password and confirm password match
 *       - Calls register() from AuthContext
 *       - Shows toast feedback for success or errors
 *
 * CONNECTS TO:
 *   - AuthContext.jsx   → Handles registration API call
 *   - authService.js    → Backend API request
 *   - App.jsx           → Route path '/register'
 * ============================================================
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import useAuth from '../hooks/useAuth';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Validate required fields
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      toast.error('Please complete all fields.');
      return;
    }

    // Validate email format using simple regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    // Validate password length
    if (password.length < 8) {
      toast.error('Password must be at least 8 characters long.');
      return;
    }

    // Confirm password matches
    if (password !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);

    const success = await register(name, email, password);

    if (success) {
      toast.success('Account created successfully.');
      navigate('/dashboard');
    } else {
      toast.error('Registration failed. Please try again.');
    }

    setIsSubmitting(false);
  };

  return (
    <main className="page page-auth">
      <section className="auth-card card glass-card">
        <div className="auth-header">
          <h1>Create your account</h1>
          <p>Start managing your goals, track progress, and stay productive.</p>
        </div>

        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              required
            />
          </label>

          <label>
            Confirm Password
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat your password"
              required
            />
          </label>

          <button type="submit" className="button button-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{' '}
          <Link to="/login" className="link-secondary">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
};

export default Register;
