// ─────────────────────────────────────────
// pages/Auth/AuthPage.jsx
// ─────────────────────────────────────────
import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SpinnerInline } from '../../components/Spinner/Spinner';
import './AuthPage.css';

const FEATURES = [
  { icon: 'fa-map-location-dot',  text: 'Real-time pharmacy map'   },
  { icon: 'fa-magnifying-glass',  text: 'Find medicines near you'  },
  { icon: 'fa-scale-balanced',    text: 'Compare prices instantly' },
  { icon: 'fa-star',              text: 'Ratings & reviews'        },
  { icon: 'fa-heart',             text: 'Save your favourites'     },
  { icon: 'fa-clock-rotate-left', text: 'Full search history'      },
];

export default function AuthPage() {
  const { login, signup, showToast } = useApp();

  const [mode,    setMode]    = useState('login');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm,  setConfirm]  = useState('');
  const [errors,   setErrors]   = useState({});

  function switchMode(m) {
    setMode(m);
    setErrors({});
    setUsername('');
    setPassword('');
    setConfirm('');
  }

  function clearErr(field) {
    setErrors(prev => ({ ...prev, [field]: '' }));
  }

  function validate() {
    const e = {};
    if (!username.trim())         e.username = 'Username is required';
    else if (username.length < 3) e.username = 'Min 3 characters';
    if (!password)                e.password = 'Password is required';
    else if (mode === 'signup' && password.length < 6) e.password = 'Min 6 characters';
    if (mode === 'signup' && password !== confirm)     e.confirm  = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));

    if (mode === 'login') {
      const ok = login(username.trim(), password);
      if (!ok) setErrors({ form: 'Invalid credentials. Try demo / Demo@1234' });
    } else {
      const ok = signup(username.trim(), password);
      if (ok) {
        showToast('Account created! Please sign in.', 'success');
        switchMode('login');
        setUsername(username.trim());
      } else {
        setErrors({ username: 'Username already taken.' });
      }
    }
    setLoading(false);
  }

  const isLogin = mode === 'login';

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-orb orb-1" />
        <div className="auth-orb orb-2" />
        <div className="auth-orb orb-3" />
        <div className="auth-grid" />
      </div>

      {/* LEFT PANEL */}
      <div className="auth-left">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <i className="fa-solid fa-capsules" />
          </div>
          <div>
            <div className="auth-brand-name">MediNav <span>Pro</span></div>
            <div className="auth-brand-tag">
              <i className="fa-solid fa-location-crosshairs" />
              Your intelligent medicine navigator
            </div>
          </div>
        </div>

        <ul className="auth-features">
          {FEATURES.map((f, i) => (
            <li key={i} className="auth-feature-item fade-up" style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="af-icon"><i className={`fa-solid ${f.icon}`} /></div>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>

        <div className="auth-kpis">
          <div className="auth-kpi">
            <i className="fa-solid fa-city auth-kpi-icon" />
            <b>15+</b><small>Cities</small>
          </div>
          <div className="auth-kpi">
            <i className="fa-solid fa-store auth-kpi-icon" />
            <b>50+</b><small>Pharmacies</small>
          </div>
          <div className="auth-kpi">
            <i className="fa-solid fa-pills auth-kpi-icon" />
            <b>10+</b><small>Medicines</small>
          </div>
        </div>
      </div>

      {/* RIGHT CARD */}
      <div className="auth-right">
        <div className="auth-card">

          <div className="auth-tabs">
            <button className={`auth-tab ${isLogin ? 'active' : ''}`} onClick={() => switchMode('login')}>
              <i className="fa-solid fa-right-to-bracket" /> Sign In
            </button>
            <button className={`auth-tab ${!isLogin ? 'active' : ''}`} onClick={() => switchMode('signup')}>
              <i className="fa-solid fa-user-plus" /> Sign Up
            </button>
          </div>

          <h2 className="auth-heading">
            <i className={`fa-solid ${isLogin ? 'fa-right-to-bracket' : 'fa-user-plus'} auth-heading-icon`} />
            {isLogin ? 'Welcome back' : 'Create account'}
          </h2>

          <p className="auth-subheading">
            <i className={`fa-solid ${isLogin ? 'fa-shield-halved' : 'fa-certificate'} auth-sub-icon`} />
            {isLogin ? 'Sign in to access your medicine finder' : 'Join MediNav Pro today — free forever'}
          </p>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>

            {/* Username */}
            <div className="auth-field">
              <label className="auth-label">
                <i className="fa-solid fa-user" /> Username
              </label>
              <div className="auth-input-wrap">
                <i className="fa-solid fa-user auth-input-ico" />
                <input
                  className={`auth-input ${errors.username ? 'auth-input-err' : ''}`}
                  placeholder="Enter username"
                  value={username}
                  autoComplete="username"
                  onChange={e => { setUsername(e.target.value); clearErr('username'); }}
                />
              </div>
              {errors.username && (
                <div className="auth-field-err">
                  <i className="fa-solid fa-circle-exclamation" /> {errors.username}
                </div>
              )}
            </div>

            {/* Password */}
            <div className="auth-field">
              <label className="auth-label">
                <i className="fa-solid fa-lock" /> Password
              </label>
              <div className="auth-input-wrap">
                <i className="fa-solid fa-lock auth-input-ico" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  className={`auth-input ${errors.password ? 'auth-input-err' : ''}`}
                  placeholder="Enter password"
                  value={password}
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                  onChange={e => { setPassword(e.target.value); clearErr('password'); }}
                />
                <button
                  type="button"
                  className="auth-pwd-toggle"
                  onClick={() => setShowPwd(p => !p)}
                >
                  <i className={`fa-solid ${showPwd ? 'fa-eye-slash' : 'fa-eye'}`} />
                </button>
              </div>
              {errors.password && (
                <div className="auth-field-err">
                  <i className="fa-solid fa-circle-exclamation" /> {errors.password}
                </div>
              )}
            </div>

            {/* Confirm — signup only */}
            {!isLogin && (
              <div className="auth-field">
                <label className="auth-label">
                  <i className="fa-solid fa-lock" /> Confirm Password
                </label>
                <div className="auth-input-wrap">
                  <i className="fa-solid fa-lock-open auth-input-ico" />
                  <input
                    type="password"
                    className={`auth-input ${errors.confirm ? 'auth-input-err' : ''}`}
                    placeholder="Re-enter your password"
                    value={confirm}
                    autoComplete="new-password"
                    onChange={e => { setConfirm(e.target.value); clearErr('confirm'); }}
                  />
                </div>
                {errors.confirm && (
                  <div className="auth-field-err">
                    <i className="fa-solid fa-circle-exclamation" /> {errors.confirm}
                  </div>
                )}
              </div>
            )}

            {/* Form error */}
            {errors.form && (
              <div className="auth-form-err">
                <i className="fa-solid fa-triangle-exclamation" /> {errors.form}
              </div>
            )}

            {/* Submit */}
            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading
                ? <><SpinnerInline size={18} /> Processing...</>
                : <>
                    <i className={`fa-solid ${isLogin ? 'fa-right-to-bracket' : 'fa-user-plus'}`} />
                    {isLogin ? 'Sign In' : 'Create Account'}
                  </>
              }
            </button>
          </form>

          {/* Demo */}
          {isLogin && (
            <button
              className="auth-demo-btn"
              type="button"
              onClick={() => { setUsername('demo'); setPassword('Demo@1234'); }}
            >
              <i className="fa-solid fa-bolt" /> Quick Demo — demo / Demo@1234
            </button>
          )}

          <div className="auth-divider">
            <i className="fa-solid fa-ellipsis auth-divider-icon" />
          </div>

          <p className="auth-switch">
            <i className={`fa-solid ${isLogin ? 'fa-user-plus' : 'fa-right-to-bracket'}`} />
            {isLogin ? " Don't have an account? " : ' Already have an account? '}
            <button type="button" onClick={() => switchMode(isLogin ? 'signup' : 'login')}>
              {isLogin ? 'Sign up free' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
