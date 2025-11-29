import React, {useState, useEffect} from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';
import './StartPages.css';

export default function MentorStart(){
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  
  useEffect(() => {
    API.get('/tests?role=mentor')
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
            <div className="nav-logo" onClick={() => navigate('/')}>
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
              <h1>🎯 Mentor Technical Portal</h1>
              <p>Demonstrate your expertise and join as an INNOVIII mentor</p>
            </div>
            <div className="header-visual">
              <div className="floating-icon">🌟</div>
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
              placeholder="Search technical tests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Stats Card */}
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-icon">💻</div>
            <div className="stat-info">
              <h3>{tests.length}</h3>
              <p>Technical Tests</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏱️</div>
            <div className="stat-info">
              <h3>60</h3>
              <p>Minutes</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-info">
              <h3>Expert</h3>
              <p>Level</p>
            </div>
          </div>
        </div>

        {/* Tests Grid */}
        <div className="tests-section">
          <h2 className="section-title">Technical Assessment Tests</h2>
          
          {filteredTests.length === 0 ? (
            <div className="no-tests">
              <div className="no-tests-icon">🔧</div>
              <h3>No technical tests available</h3>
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
                    <span className="test-badge">Mentor</span>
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
                      <div className="meta-item">
                        <span className="meta-icon">⭐</span>
                        <span>Advanced</span>
                      </div>
                    </div>

                    <div className="test-features">
                      <span className="feature-tag">Technical</span>
                      <span className="feature-tag">Leadership</span>
                      <span className="feature-tag">Mentorship</span>
                    </div>
                  </div>

                  <div className="test-card-footer">
                    <button 
                      className="btn-start-test"
                      onClick={() => navigate(`/test/${test._id}`)}
                    >
                      <span className="btn-icon">🚀</span>
                      Start Assessment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Mentor Requirements */}
        <div className="info-section">
          <div className="info-card">
            <h3>🎯 Mentor Qualifications</h3>
            <div className="instructions-list">
              <div className="instruction-item">
                <span className="instruction-icon">💡</span>
                <div>
                  <strong>Technical Expertise</strong>
                  <p>Strong knowledge in your field of specialization</p>
                </div>
              </div>
              <div className="instruction-item">
                <span className="instruction-icon">🤝</span>
                <div>
                  <strong>Leadership Skills</strong>
                  <p>Ability to guide and inspire others</p>
                </div>
              </div>
              <div className="instruction-item">
                <span className="instruction-icon">🎓</span>
                <div>
                  <strong>Teaching Ability</strong>
                  <p>Skill in explaining complex concepts clearly</p>
                </div>
              </div>
              <div className="instruction-item">
                <span className="instruction-icon">🌟</span>
                <div>
                  <strong>Innovation Mindset</strong>
                  <p>Passion for creativity and problem-solving</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}