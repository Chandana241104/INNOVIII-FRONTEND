import React, {useEffect, useState} from 'react';
import API from '../../api/api';
import { Link } from 'react-router-dom';
import './Dashboard.css';

export default function Dashboard(){
  const [subs, setSubs] = useState([]);
  const [filters, setFilters] = useState({ testId: '', status: '', name: '', email: '' });
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const token = localStorage.getItem('innoviii_admin_token');

  const fetchSubmissions = async () => {
    if(!token) return;
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.testId) params.append('testId', filters.testId);
      if (filters.status) params.append('status', filters.status);
      if (filters.name) params.append('name', filters.name);
      if (filters.email) params.append('email', filters.email);

      const response = await API.get(`/admin/submissions?${params.toString()}`, { 
        headers: { Authorization: 'Bearer ' + token } 
      });
      setSubs(response.data.submissions);
    } catch (error) {
      console.error('Error fetching submissions:', error);
      alert('Error loading submissions');
    } finally {
      setLoading(false);
    }
  };

  const fetchTests = async () => {
    try {
      const [memberRes, mentorRes] = await Promise.all([
        API.get('/tests?role=member'),
        API.get('/tests?role=mentor')
      ]);
      setTests([...memberRes.data.tests, ...mentorRes.data.tests]);
    } catch (error) {
      console.error('Error fetching tests:', error);
    }
  };

  useEffect(() => {
    fetchSubmissions();
    fetchTests();
  }, [token]);

  const exportCSV = async () => {
    if (!filters.testId) {
      alert('Please select a test first');
      return;
    }
    
    try {
      setExporting(true);
      const response = await API.get(`/admin/export?testId=${filters.testId}`, {
        headers: { Authorization: 'Bearer ' + token },
        responseType: 'blob'
      });
      
      // Create blob link to download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      
      // Get filename from content-disposition header or use default
      const contentDisposition = response.headers['content-disposition'];
      let filename = `submissions_${filters.testId}.csv`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
        if (filenameMatch.length === 2) {
          filename = filenameMatch[1];
        }
      }
      
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      alert('CSV exported successfully!');
    } catch (err) {
      console.error('Export error:', err);
      alert('Error exporting CSV. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  const clearFilters = () => {
    setFilters({ testId: '', status: '', name: '', email: '' });
  };

  if(!token) return (
    <div className="admin-container">
      <div className="auth-required">
        <h3>Authentication Required</h3>
        <p>Please login to access the admin dashboard.</p>
        <Link to="/admin/login" className="btn-login-redirect">
          Go to Login
        </Link>
      </div>
    </div>
  );
  
  return (
    <div className="admin-container">
      <div className="admin-header">
        <div className="container">
          <h1>Admin Dashboard</h1>
          <p>Manage tests, submissions, and exports</p>
        </div>
      </div>

      <div className="container">
        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>{subs.length}</h3>
              <p>Total Submissions</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{subs.filter(s => s.status === 'graded').length}</h3>
              <p>Graded</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>{subs.filter(s => s.status === 'pending').length}</h3>
              <p>Pending</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <div className="stat-info">
              <h3>{tests.length}</h3>
              <p>Active Tests</p>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="filters-card">
          <h3>🔍 Filter Submissions</h3>
          <div className="filters-grid">
            <div className="filter-group">
              <label>Test</label>
              <select 
                value={filters.testId} 
                onChange={e => setFilters({...filters, testId: e.target.value})}
              >
                <option value="">All Tests</option>
                {tests.map(test => (
                  <option key={test._id} value={test._id}>{test.title}</option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label>Status</label>
              <select 
                value={filters.status} 
                onChange={e => setFilters({...filters, status: e.target.value})}
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="partially_graded">Partially Graded</option>
                <option value="graded">Graded</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label>Name</label>
              <input 
                type="text" 
                placeholder="Search by name"
                value={filters.name}
                onChange={e => setFilters({...filters, name: e.target.value})}
              />
            </div>
            
            <div className="filter-group">
              <label>Email</label>
              <input 
                type="text" 
                placeholder="Search by email"
                value={filters.email}
                onChange={e => setFilters({...filters, email: e.target.value})}
              />
            </div>
          </div>
          
          <div className="filter-actions">
            <button className="btn-apply" onClick={fetchSubmissions}>
              Apply Filters
            </button>
            <button className="btn-clear" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        </div>

        {/* Export Section */}
        <div className="export-card">
          <h3>📤 Export Data</h3>
          <div className="export-controls">
            <select 
              value={filters.testId} 
              onChange={e => setFilters({...filters, testId: e.target.value})}
            >
              <option value="">Select Test to Export</option>
              {tests.map(test => (
                <option key={test._id} value={test._id}>{test.title}</option>
              ))}
            </select>
            <button 
              className="btn-export" 
              onClick={exportCSV}
              disabled={!filters.testId || exporting}
            >
              {exporting ? 'Exporting...' : 'Export CSV'}
            </button>
          </div>
        </div>

        {/* Submissions Table */}
        <div className="submissions-card">
          <div className="card-header">
            <h3>📋 Submissions ({subs.length})</h3>
            <button className="btn-refresh" onClick={fetchSubmissions}>
              🔄 Refresh
            </button>
          </div>

          {loading ? (
            <div className="loading-table">
              <div className="spinner"></div>
              <p>Loading submissions...</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="submissions-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Test</th>
                    <th>Auto Score</th>
                    <th>Manual Score</th>
                    <th>Total Score</th>
                    <th>Status</th>
                    <th>Submitted At</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subs.map(s => (
                    <tr key={s._id} className="submission-row">
                      <td className="taker-name">{s.takerName}</td>
                      <td className="taker-email">{s.takerEmail}</td>
                      <td className="test-title">{s.testId?.title}</td>
                      <td className="score auto-score">{s.autoScore || 0}</td>
                      <td className="score manual-score">{s.manualScore || 0}</td>
                      <td className="score total-score">{s.totalScore || 0}</td>
                      <td>
                        <span className={`status-badge ${s.status}`}>
                          {s.status}
                        </span>
                      </td>
                      <td className="submitted-at">
                        {new Date(s.submittedAt).toLocaleString()}
                      </td>
                      <td className="actions">
                        <Link 
                          to={`/admin/submissions/${s._id}`} 
                          className="btn-view-details"
                        >
                          👁️ View
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {subs.length === 0 && (
                    <tr>
                      <td colSpan="9" className="no-data">
                        <div className="no-data-content">
                          <span className="no-data-icon">📝</span>
                          <p>No submissions found</p>
                          <small>Try adjusting your filters</small>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}