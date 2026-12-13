import { useState } from 'react';
import { Lock, User, Eye, EyeOff, ArrowLeft, AlertCircle, ShieldCheck } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';

export default function AdminLogin({ onBackToSite, onLoginSuccess }) {
  const { settings, loginAdmin } = useWebsite();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setSubmitting(true);
    const result = loginAdmin(username, password);
    setSubmitting(false);

    if (result.ok) {
      onLoginSuccess();
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <button
          type="button"
          className="admin-back-link"
          onClick={onBackToSite}
        >
          <ArrowLeft size={16} />
          <span>Back to {settings.websiteName}</span>
        </button>

        <div className="admin-login-card__header">
          <div className="admin-login-card__icon" aria-hidden="true">
            <ShieldCheck size={26} />
          </div>
          <h1>Admin Sign In</h1>
          <p>
            Sign in to manage service categories, pricing, WhatsApp settings, and
            website content.
          </p>
        </div>

        {error && (
          <div className="alert alert--error" role="alert">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-form" noValidate>
          <div className="form-group">
            <label htmlFor="admin-username">Username</label>
            <div className="input-with-icon">
              <User size={17} className="input-with-icon__left" />
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="admin-password">Password</label>
            <div className="input-with-icon">
              <Lock size={17} className="input-with-icon__left" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="input-with-icon__right"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn--primary btn--full"
            disabled={submitting}
          >
            {submitting ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
}

