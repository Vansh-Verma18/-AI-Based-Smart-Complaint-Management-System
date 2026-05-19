import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

function Header({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <header className="modern-header">
      <div className="header-container">
        <Link to={user ? "/dashboard" : "/login"} className="header-brand">
          <div className="brand-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              <circle cx="12" cy="10" r="2" fill="#ef4444"/>
              <path d="M9 14L12 17L15 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="brand-text">Complaint System</span>
        </Link>

        <nav className="header-nav">
          {user && (
            <>
              <Link to="/dashboard" className="nav-item">
                <span className="nav-icon">🏠</span>
                Home
              </Link>
              <Link to="/complaints" className="nav-item">
                <span className="nav-icon">📋</span>
                Complaints
              </Link>
              <Link to="/submit" className="nav-item nav-item-primary">
                <span className="nav-icon">➕</span>
                Submit
              </Link>
            </>
          )}
          
          {user ? (
            <div className="user-menu">
              <div className="user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="user-name">{user.name}</span>
              <button onClick={handleLogout} className="btn-logout">
                <span>🚪</span>
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-auth btn-login">Login</Link>
              <Link to="/register" className="btn-auth btn-register">Sign Up</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
