import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './LoginPage.css';

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getPasswordStrength(password) {
  if (!password) return null;
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (score <= 1) return { label: 'Weak', className: 'strength--weak' };
  if (score === 2) return { label: 'Fair', className: 'strength--fair' };
  if (score === 3) return { label: 'Good', className: 'strength--good' };
  return { label: 'Strong', className: 'strength--strong' };
}

function LoginForm({ type, onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const isCustomer = type === 'customer';
  const accent = isCustomer ? 'var(--rose)' : 'var(--purple)';
  const strength = getPasswordStrength(password);

  const handleSubmit = () => {
    const newErrors = {};
    if (!validateEmail(email)) newErrors.email = 'Enter a valid email address';
    if (password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (Object.keys(newErrors).length) { setErrors(newErrors); return; }
    login(type, email);
    navigate(type === 'salon' ? '/dashboard' : '/salons');
  };

  return (
    <div className="login-form card card-body">
      <div className="login-form__header">
        <div className="login-form__icon" style={{ background: isCustomer ? '#fff1f2' : '#f5f3ff' }}>
          {isCustomer ? '👤' : '🏪'}
        </div>
        <h2 className="login-form__title">{isCustomer ? 'Customer' : 'Salon'} Login</h2>
        <p className="text-muted login-form__sub">Sign in to your {isCustomer ? 'customer' : 'business'} account</p>
      </div>

      {/* Demo hint */}
      <div className="login-form__hint">
        <strong>Demo:</strong> Use any valid email + 8+ character password
      </div>

      <div className="form-group">
        <label className="form-label">{isCustomer ? 'Email Address' : 'Business Email'}</label>
        <input
          type="email"
          className={`form-control ${errors.email ? 'error' : ''}`}
          placeholder="you@example.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: '' })); }}
        />
        {errors.email && <p className="error-text">{errors.email}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <input
          type="password"
          className={`form-control ${errors.password ? 'error' : ''}`}
          placeholder="Min 8 characters"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: '' })); }}
        />
        {strength && (
          <p className={`login-form__strength ${strength.className}`}>{strength.label}</p>
        )}
        {errors.password && <p className="error-text">{errors.password}</p>}
      </div>

      <button
        className="btn btn-lg btn-full login-form__submit"
        style={{ background: accent, color: '#fff', border: 'none' }}
        onClick={handleSubmit}
      >
        Login
      </button>

      <div className="login-form__divider"><span>or</span></div>

      <button className="btn login-form__google">
        <img
          src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
          alt="Google"
          width={18}
        />
        Continue with Google
      </button>

      <p className="login-form__footer">
        Don't have an account?{' '}
        <a href="#signup" onClick={(e) => e.preventDefault()} style={{ color: accent }}>Sign up</a>
      </p>

      <button className="btn btn-secondary login-form__back" onClick={onBack}>
        ← Back to selection
      </button>
    </div>
  );
}

export default function LoginPage() {
  const [view, setView] = useState('select'); // select | customer | salon

  return (
    <div className="login-page">
      <div className="container login-page__container">
        {view === 'select' && (
          <div className="login-select fade-up">
            <div className="login-select__head">
              <h1 className="login-select__title">Select Login Type</h1>
              <p className="text-muted">Choose how you'd like to access your account</p>
            </div>
            <div className="login-select__options">
              {[
                {
                  type: 'customer',
                  icon: '👤',
                  title: 'Login as Customer',
                  desc: 'Book appointments, manage your profile, and view history',
                  accent: 'var(--rose)',
                },
                {
                  type: 'salon',
                  icon: '🏪',
                  title: 'Login as Salon',
                  desc: 'Manage your business, bookings, staff, and customers',
                  accent: 'var(--purple)',
                },
              ].map((opt) => (
                <button
                  key={opt.type}
                  className="login-select__option card"
                  onClick={() => setView(opt.type)}
                  style={{ '--accent': opt.accent }}
                >
                  <div className="login-select__option-icon">{opt.icon}</div>
                  <h3 className="login-select__option-title">{opt.title}</h3>
                  <p className="login-select__option-desc text-muted">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {(view === 'customer' || view === 'salon') && (
          <div className="fade-up">
            <LoginForm type={view} onBack={() => setView('select')} />
          </div>
        )}
      </div>
    </div>
  );
}
