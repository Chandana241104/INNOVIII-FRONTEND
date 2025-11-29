import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

export default function LandingPage(){
  const nav = useNavigate();
  
  return (
    <div className="landing-container">
      {/* Navigation Header */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-left">
            <div className="nav-logo">
            <img src="/images/logo.jpg" alt="INNOVIII Logo" className="logo-img" />
            <span className="logo-text">INNOVIII</span>
          </div>
          </div>
           <div className="nav-right">
            <button className="btn-home" onClick={() => window.location.reload()}>
              🏠 Home
            </button>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-background">
          <div className="floating-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
            <div className="shape shape-4"></div>
          </div>
        </div>
        
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="hero-content">
                <div className="logo-hero">
                  <img src="/images/logo.jpg" alt="INNOVIII" className="hero-logo" />
                  <h1 className="hero-title">
                    <span className="innoviii-text">INNOVIII</span>
                  </h1>
                </div>
                <p className="hero-tagline">INNOVATE, INVENT & INSPIRE</p>
                <p className="hero-subtitle">
                  Welcome to our innovation community. Take the first step towards 
                  an exciting journey of growth, collaboration, and technological advancement.
                </p>
                
                <div className="cta-buttons">
                  <button className="btn-cta primary" onClick={() => nav('/member/start')}>
                    <span className="btn-icon">👥</span>
                    Start as Member
                  </button>
                  <button className="btn-cta secondary" onClick={() => nav('/mentor/start')}>
                    <span className="btn-icon">🎯</span>
                    Start as Mentor
                  </button>
                  <button className="btn-cta admin" onClick={() => nav('/admin/login')}>
                    <span className="btn-icon">⚙️</span>
                    Admin Portal
                  </button>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="hero-visual">
                <div className="visual-card card-1">
                  <div className="card-icon">🚀</div>
                  <h4>Innovate</h4>
                  <p>Push boundaries with creative thinking</p>
                </div>
                <div className="visual-card card-2">
                  <div className="card-icon">💡</div>
                  <h4>Invent</h4>
                  <p>Create groundbreaking solutions</p>
                </div>
                <div className="visual-card card-3">
                  <div className="card-icon">🌟</div>
                  <h4>Inspire</h4>
                  <p>Lead and motivate others</p>
                </div>
                <div className="visual-card card-4">
                  <div className="card-icon">🤝</div>
                  <h4>Collaborate</h4>
                  <p>Work together for greater impact</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <div className="container">
          <h2 className="section-title">Why Join INNOVIII?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌐</div>
              <h3>Global Community</h3>
              <p>Connect with innovators and creators from around the world</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Learning Resources</h3>
              <p>Access exclusive educational content and mentorship programs</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>Collaboration</h3>
              <p>Work on exciting projects with like-minded individuals</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Recognition</h3>
              <p>Get recognized for your innovations and achievements</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💼</div>
              <h3>Career Growth</h3>
              <p>Enhance your skills and boost your career prospects</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Innovation Hub</h3>
              <p>Be part of cutting-edge technological advancements</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <img src="/images/logo.jpg" alt="INNOVIII Logo" className="footer-logo-img" />
              <span className="footer-logo-text">INNOVIII</span>
            </div>
            <p className="footer-tagline">INNOVATE, INVENT & INSPIRE</p>
            <p className="footer-description">
              Building the next generation of innovators, creators, and leaders.
            </p>
            <div className="footer-links">
              <button onClick={() => nav('/member/start')} className="footer-link">Member Portal</button>
              <button onClick={() => nav('/mentor/start')} className="footer-link">Mentor Portal</button>
              <button onClick={() => nav('/admin/login')} className="footer-link">Admin Portal</button>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2024 INNOVIII Community. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}