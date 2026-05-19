import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="modern-footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-brand">
              <div className="footer-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  <circle cx="12" cy="10" r="2" fill="#ef4444"/>
                  <path d="M9 14L12 17L15 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span>Complaint System</span>
            </div>
            <p className="footer-description">
              AI-powered complaint management for efficient resolution and customer satisfaction.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><button type="button" onClick={() => alert('About page coming soon!')}>About Us</button></li>
              <li><button type="button" onClick={() => alert('Features page coming soon!')}>Features</button></li>
              <li><button type="button" onClick={() => alert('Contact page coming soon!')}>Contact</button></li>
              <li><button type="button" onClick={() => alert('Help page coming soon!')}>Help Center</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li><button type="button" onClick={() => alert('Privacy Policy page coming soon!')}>Privacy Policy</button></li>
              <li><button type="button" onClick={() => alert('Terms of Service page coming soon!')}>Terms of Service</button></li>
              <li><button type="button" onClick={() => alert('Cookie Policy page coming soon!')}>Cookie Policy</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Connect</h4>
            <div className="social-links">
              <button type="button" className="social-btn" onClick={() => alert('Twitter coming soon!')}>
                <span>🐦</span>
              </button>
              <button type="button" className="social-btn" onClick={() => alert('LinkedIn coming soon!')}>
                <span>💼</span>
              </button>
              <button type="button" className="social-btn" onClick={() => alert('GitHub coming soon!')}>
                <span>💻</span>
              </button>
              <button type="button" className="social-btn" onClick={() => alert('Email coming soon!')}>
                <span>📧</span>
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 AI-Based Smart Complaint Management System. All rights reserved.</p>
          <p className="footer-tagline">Built with ❤️ for better customer service</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
