import React, {useState, useEffect} from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';
import './StartPages.css';

export default function MemberStart(){
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  
  useEffect(() => {
    API.get('/tests?role=member')
      .then(r => {
        setTests(r.data.tests);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const filteredTests = tests.filter(test =>
    test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="start-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading available tests...</p>
        </div>
      </div>
    );
  }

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

      <div className="start-header">
        <div className="container">
          <div className="header-content">
            <div className="header-text">
              <h1>🎯 Member Entrance Portal</h1>
              <p>Choose a test to begin your INNOVIII journey as a member</p>
            </div>
            <div className="header-visual">
              <div className="floating-icon">👥</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Search Section */}
        <div className="search-section">
          <div className="search-card">
            <div className="search-icon">🔍</div>
            <input
              type="text"
              placeholder="Search tests by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Stats Card */}
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>{tests.length}</h3>
              <p>Available Tests</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏱️</div>
            <div className="stat-info">
              <h3>60</h3>
              <p>Minutes Each</p>
            </div>

          </div>

          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-info">
              <h3>Skill</h3>
              <p>Based</p>
            </div>
          </div>
        </div>

        {/* Tests Grid */}
        <div className="tests-section">
          <h2 className="section-title">Available Tests</h2>
          
          {filteredTests.length === 0 ? (
            <div className="no-tests">
              <div className="no-tests-icon">📝</div>
              <h3>No tests available at the moment</h3>
              <p>Please check back later or contact the administrator.</p>
              {searchTerm && (
                <button 
                  className="btn-clear-search"
                  onClick={() => setSearchTerm('')}
                >
                  Clear Search
                </button>
              )}
            </div>
          ) : (
            <div className="tests-grid">
              {filteredTests.map(test => (
                <div key={test._id} className="test-card">
                  <div className="test-card-header">
                    <h3>{test.title}</h3>
                    <span className="test-badge">Member</span>
                  </div>
                  
                  <div className="test-card-body">
                    <p className="test-description">{test.description}</p>
                    
                    <div className="test-meta">
                      <div className="meta-item">
                        <span className="meta-icon">⏱️</span>
                        <span>{test.durationMinutes || 60} mins</span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-icon">📝</span>
                        <span>{test.questions?.length || 0} questions</span>
                      </div>
                    </div>

                    <div className="test-features">
                      <span className="feature-tag">Behavioral</span>
                      <span className="feature-tag">Problem Solving</span>
                      <span className="feature-tag">Innovation</span>
                    </div>
                  </div>

                  <div className="test-card-footer">
                    <button 
                      className="btn-start-test"
                      onClick={() => navigate(`/test/${test._id}`)}
                    >
                      <span className="btn-icon">🚀</span>
                      Start Test
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="info-section">
          <div className="info-card">
            <h3>📋 Test Instructions</h3>
            <div className="instructions-list">
              <div className="instruction-item">
                <span className="instruction-icon">✅</span>
                <div>
                  <strong>Complete all questions</strong>
                  <p>Answer all questions to the best of your ability</p>
                </div>
              </div>
              <div className="instruction-item">
                <span className="instruction-icon">⏱️</span>
                <div>
                  <strong>Time management</strong>
                  <p>Keep track of time for each section</p>
                </div>
              </div>
              <div className="instruction-item">
                <span className="instruction-icon">💡</span>
                <div>
                  <strong>Think creatively</strong>
                  <p>Showcase your innovative thinking skills</p>
                </div>
              </div>
              <div className="instruction-item">
                <span className="instruction-icon">🎯</span>
                <div>
                  <strong>Be authentic</strong>
                  <p>Provide genuine responses that reflect your abilities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}