import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';
import './Login.css';

function Login({ setUser }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await login(formData);
      
      if (response.data.success) {
        localStorage.setItem('user', JSON.stringify(response.data.data));
        setUser(response.data.data);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Left Side - Testimonial */}
      <div className="login-left">
        <div className="brand-logo">
          <svg className="brand-icon-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="3" width="2" height="2" fill="currentColor"/>
            <rect x="3" y="8" width="2" height="2" fill="currentColor"/>
            <rect x="3" y="13" width="2" height="2" fill="currentColor"/>
            <rect x="8" y="3" width="2" height="2" fill="currentColor"/>
            <rect x="8" y="8" width="2" height="2" fill="currentColor"/>
            <rect x="13" y="3" width="2" height="2" fill="currentColor"/>
          </svg>
          <span>Smart Complaint AI</span>
        </div>

        <div className="testimonial-content">
          <div className="testimonial-icon">
            🤖
          </div>

          <h2 className="testimonial-quote">
            "AI-powered complaint management transformed our customer satisfaction in weeks."
          </h2>

          <div className="testimonial-author">
            <div className="author-avatar">
              👤
            </div>
            <div className="author-info">
              <h4>Admin User</h4>
              <p>System Administrator, Complaint Dept</p>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon">📊</div>
            <div className="stats-info">
              <h3>95%</h3>
              <p>Resolution Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="login-right">
        <div className="login-form-container">
          <div className="login-header">
            <h1>Welcome back</h1>
            <p>Sign in to continue to your dashboard.</p>
          </div>

          {error && (
            <div className="alert alert-error">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="name@company.com"
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <div className="password-group">
                <label>Password</label>
                <button type="button" className="forgot-password" onClick={() => alert('Password reset feature coming soon!')}>
                  Forgot password?
                </button>
              </div>
              <div className="input-wrapper">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="form-input"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-login" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <span>→</span>
                </>
              )}
            </button>
          </form>

          <div className="divider">
            <span>Or continue with</span>
          </div>

          <div className="social-login">
            <button className="social-btn" type="button">
              <svg className="social-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button className="social-btn" type="button">
              <svg className="social-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              Apple
            </button>
          </div>

          <div className="login-footer">
            <p>
              Don't have an account?
              <Link to="/register" className="register-link">Sign up</Link>
            </p>
            <div className="footer-links">
              <button type="button" className="footer-link" onClick={() => alert('Privacy Policy page coming soon!')}>Privacy Policy</button>
              <button type="button" className="footer-link" onClick={() => alert('Terms of Service page coming soon!')}>Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
