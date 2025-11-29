import React, {useState} from 'react';
import API from '../../api/api';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

export default function Login(){
  const [credentials, setCredentials] = useState({ email:'', password:''});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await API.post('/auth/admin/login', credentials);
      if(res.data && res.data.token){
        localStorage.setItem('innoviii_admin_token', res.data.token);
        navigate('/admin/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  return (
    <div className="start-container">
      {/* Header */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-left">
            <div className="nav-logo">
            <img src="/images/logo.jpg" alt="INNOVIII Logo" className="logo-img" />
            <span className="logo-text">INNOVIII</span>
          </div>
          </div>
          <div className="nav-right">
            <button className="btn-home" onClick={() => navigate('/')}>
              🏠 Home
            </button>
          </div>
        </div>
      </nav>


      <div className="login-content">
        <div className="login-background">
          <div className="floating-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>

        <div className="container">
          <div className="login-grid">
            {/* Login Form */}
            <div className="login-form-section">
              <div className="login-card">
                <div className="login-header">
                  <div className="login-icon">⚙️</div>
                  <h1>Admin Portal</h1>
                  <p>Access the administration dashboard</p>
                </div>

                {error && (
                  <div className="error-message">
                    <span className="error-icon">⚠️</span>
                    {error}
                  </div>
                )}

                <form onSubmit={handleLogin} className="login-form">
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      <span className="label-icon">📧</span>
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-input"
                      placeholder="Enter your admin email"
                      value={credentials.email}
                      onChange={handleChange}
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="password" className="form-label">
                      <span className="label-icon">🔒</span>
                      Password
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      className="form-input"
                      placeholder="Enter your password"
                      value={credentials.password}
                      onChange={handleChange}
                      required
                      disabled={loading}
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="login-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="btn-spinner"></div>
                        Signing In...
                      </>
                    ) : (
                      <>
                        <span className="btn-icon">🚀</span>
                        Sign In to Dashboard
                      </>
                    )}
                  </button>
                </form>

                <div className="login-footer">
                  <p className="security-note">
                    <span className="security-icon">🛡️</span>
                    Secure admin access only
                  </p>
                </div>
              </div>
            </div>

            {/* Login Info */}
            <div className="login-info-section">
              <div className="info-card">
                <h2>Admin Dashboard Features</h2>
                <div className="features-list">
                  <div className="feature-item">
                    <span className="feature-icon">📊</span>
                    <div>
                      <h4>Analytics & Reports</h4>
                      <p>View comprehensive test statistics and performance metrics</p>
                    </div>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">👥</span>
                    <div>
                      <h4>User Management</h4>
                      <p>Monitor member and mentor submissions and progress</p>
                    </div>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">📝</span>
                    <div>
                      <h4>Test Management</h4>
                      <p>Create and manage assessment tests for different roles</p>
                    </div>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">📤</span>
                    <div>
                      <h4>Data Export</h4>
                      <p>Export submission data for analysis and reporting</p>
                    </div>
                  </div>
                </div>

                <div className="admin-tips">
                  <h3>💡 Admin Tips</h3>
                  <ul>
                    <li>Keep your login credentials secure</li>
                    <li>Regularly review system analytics</li>
                    <li>Monitor test completion rates</li>
                    <li>Export data for backup and analysis</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}