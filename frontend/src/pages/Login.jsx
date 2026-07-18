/**
 * ============================================================
 * Login.jsx — Sign In Page
 * ============================================================
 *
 * WHAT: Allows existing users to sign in using email and password.
 *
 * WHY:  Every authenticated feature requires a valid token.
 *       This page collects credentials and logs the user in.
 *
 * HOW:  - Uses useAuth() to access login() and auth state
 *       - Validates form fields before submitting
 *       - Shows toast notifications on success/failure
 *
 * CONNECTS TO:
 *   - AuthContext.jsx   → Handles login request
 *   - authService.js    → Backend API call
 *   - App.jsx           → Route path '/login'
 * ============================================================
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import useAuth from '../hooks/useAuth';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Basic form validation
    if (!email.trim() || !password.trim()) {
      toast.error('Please fill in both email and password.');
      return;
    }

    setIsSubmitting(true);

    const success = await login(email, password);

    if (success) {
      toast.success('Welcome back!');
      navigate('/dashboard');
    } else {
      toast.error('Login failed. Please check your credentials.');
    }

    setIsSubmitting(false);
  };

  return (
    <main className="page page-auth">
      <section className="auth-card card glass-card">
        <div className="auth-header">
          <h1>Welcome back</h1>
          <p>Enter your email and password to access your goals.</p>
        </div>

        <form onSubmit={handleSubmit} className="form-grid">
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
              placeholder="Enter your password"
              required
            />
          </label>

          <button type="submit" className="button button-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="auth-footer">
          New here?{' '}
          <Link to="/register" className="link-secondary">
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
};

export default Login;
