import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-icon">✨</span>
              AI-Powered Platform
            </div>
            <h1 className="hero-title">
              Smart Complaint Management
              <span className="gradient-text"> Made Simple</span>
            </h1>
            <p className="hero-description">
              Experience the future of complaint resolution with AI-driven analysis, 
              automatic categorization, and real-time tracking. Get faster resolutions 
              and better customer satisfaction.
            </p>
            <div className="hero-actions">
              <Link to="/submit" className="btn-hero btn-primary">
                <span>➕</span>
                Submit Complaint
              </Link>
              <Link to="/complaints" className="btn-hero btn-secondary">
                <span>📋</span>
                View All Complaints
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-value">95%</div>
                <div className="stat-label">Resolution Rate</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-value">24/7</div>
                <div className="stat-label">AI Support</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-value">&lt;2h</div>
                <div className="stat-label">Avg Response</div>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-card card-1">
              <div className="card-icon">🎯</div>
              <div className="card-content">
                <div className="card-title">AI Analysis</div>
                <div className="card-subtitle">Instant Priority Detection</div>
              </div>
            </div>
            <div className="visual-card card-2">
              <div className="card-icon">⚡</div>
              <div className="card-content">
                <div className="card-title">Quick Resolution</div>
                <div className="card-subtitle">Automated Routing</div>
              </div>
            </div>
            <div className="visual-card card-3">
              <div className="card-icon">📊</div>
              <div className="card-content">
                <div className="card-title">Real-time Tracking</div>
                <div className="card-subtitle">Live Status Updates</div>
              </div>
            </div>
            <div className="floating-element element-1">🤖</div>
            <div className="floating-element element-2">✨</div>
            <div className="floating-element element-3">🚀</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Powerful Features</h2>
            <p className="section-subtitle">Everything you need for efficient complaint management</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                🤖
              </div>
              <h3>AI-Powered Analysis</h3>
              <p>Automatic priority detection, sentiment analysis, and smart categorization using advanced AI algorithms.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
                🎯
              </div>
              <h3>Smart Routing</h3>
              <p>Complaints are automatically routed to the right department based on content analysis and keywords.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
                📊
              </div>
              <h3>Real-time Tracking</h3>
              <p>Monitor complaint status in real-time with instant notifications and progress updates.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" style={{background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}>
                ⚡
              </div>
              <h3>Quick Resolution</h3>
              <p>AI-generated responses and automated workflows ensure faster complaint resolution times.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" style={{background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'}}>
                🔍
              </div>
              <h3>Advanced Search</h3>
              <p>Powerful search and filtering capabilities to find and manage complaints efficiently.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" style={{background: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'}}>
                🔒
              </div>
              <h3>Secure & Private</h3>
              <p>Enterprise-grade security with encrypted data storage and secure authentication.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="process-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Simple, fast, and efficient complaint resolution process</p>
          </div>
          <div className="process-timeline">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Submit Complaint</h3>
                <p>Fill out a simple form with your complaint details. Our AI starts analyzing immediately.</p>
              </div>
            </div>
            <div className="process-connector"></div>
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>AI Analysis</h3>
                <p>Our AI automatically detects priority, recommends departments, and generates initial responses.</p>
              </div>
            </div>
            <div className="process-connector"></div>
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Track Progress</h3>
                <p>Monitor your complaint status in real-time with notifications at every step.</p>
              </div>
            </div>
            <div className="process-connector"></div>
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Get Resolution</h3>
                <p>Receive timely resolution from the concerned department with full transparency.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of satisfied users managing complaints efficiently</p>
            <Link to="/submit" className="btn-cta">
              Submit Your First Complaint
              <span>→</span>
            </Link>
          </div>
          <div className="cta-visual">
            <div className="cta-stat">
              <div className="cta-stat-value">10K+</div>
              <div className="cta-stat-label">Complaints Resolved</div>
            </div>
            <div className="cta-stat">
              <div className="cta-stat-value">4.9/5</div>
              <div className="cta-stat-label">User Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
