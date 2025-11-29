import React, { useEffect, useState } from 'react';
import API from '../../api/api';
import { useParams, useNavigate } from 'react-router-dom';
import './SubmissionDetail.css';

export default function SubmissionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState(null);
  const [test, setTest] = useState(null);
  const [manualScore, setManualScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('innoviii_admin_token');

  useEffect(() => {
    if (!token) return;
    
    const fetchData = async () => {
      try {
        setLoading(true);
        const subRes = await API.get(`/admin/submissions/${id}`, { 
          headers: { Authorization: 'Bearer ' + token } 
        });
        
        setSubmission(subRes.data.submission);
        setManualScore(subRes.data.submission.manualScore || 0);
        
        // Fetch test details to get question texts
        if (subRes.data.submission.testId) {
          const testRes = await API.get(`/tests/${subRes.data.submission.testId._id}`);
          setTest(testRes.data.test);
        }
      } catch (err) {
        console.error('Error fetching submission:', err);
        alert('Error loading submission details');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, token]);

  const gradeSubmission = async () => {
    try {
      const res = await API.post(`/admin/submissions/${id}/grade`, 
        { manualScore: Number(manualScore) },
        { headers: { Authorization: 'Bearer ' + token } }
      );
      setSubmission(res.data.submission);
      alert('Graded successfully!');
    } catch (err) {
      alert('Error grading submission');
    }
  };

  const getQuestionText = (questionId) => {
    if (!test || !test.questions) return 'Question not found';
    const question = test.questions.find(q => q.id === questionId);
    return question ? question.text : 'Question not found';
  };

  const getQuestionType = (questionId) => {
    if (!test || !test.questions) return 'unknown';
    const question = test.questions.find(q => q.id === questionId);
    return question ? question.type : 'unknown';
  };

  const formatAnswer = (answer, questionId) => {
    const type = getQuestionType(questionId);
    
    if (type === 'multi' && Array.isArray(answer)) {
      return answer.join(', ');
    } else if ((type === 'mcq' || type === 'tf') && typeof answer === 'number') {
      // For MCQ/TF, answer is index of option
      const question = test.questions.find(q => q.id === questionId);
      if (question && question.options && question.options[answer]) {
        return `${String.fromCharCode(65 + answer)}. ${question.options[answer]}`;
      }
      return `Option ${answer + 1}`;
    }
    
    return String(answer);
  };

  if (!token) return (
    <div className="submission-detail-container">
      <div className="auth-required">
        <h3>Authentication Required</h3>
        <p>Please login to view submission details.</p>
        <button onClick={() => navigate('/admin/login')} className="btn-login-redirect">
          Go to Login
        </button>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="submission-detail-container">
        <div className="loading-detail">
          <div className="spinner"></div>
          <p>Loading submission details...</p>
        </div>
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="submission-detail-container">
        <div className="not-found">
          <h3>Submission not found</h3>
          <button onClick={() => navigate('/admin/dashboard')} className="btn-back">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="submission-detail-container">
      <div className="detail-header">
        <div className="container">
          <button onClick={() => navigate('/admin/dashboard')} className="btn-back">
            ← Back to Dashboard
          </button>
          <h1>Submission Details</h1>
        </div>
      </div>

      <div className="container">
        <div className="detail-content">
          {/* Test Taker Info */}
          <div className="info-card">
            <h3>👤 Test Taker Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Name</label>
                <span>{submission.takerName}</span>
              </div>
              <div className="info-item">
                <label>Email</label>
                <span>{submission.takerEmail}</span>
              </div>
              <div className="info-item">
                <label>Test</label>
                <span>{submission.testId?.title}</span>
              </div>
              <div className="info-item">
                <label>Role</label>
                <span className="role-badge">{submission.role}</span>
              </div>
              <div className="info-item">
                <label>Submitted</label>
                <span>{new Date(submission.submittedAt).toLocaleString()}</span>
              </div>
              <div className="info-item">
                <label>Status</label>
                <span className={`status-badge ${submission.status}`}>
                  {submission.status}
                </span>
              </div>
            </div>
          </div>

          {/* Scores */}
          <div className="scores-card">
            <h3>📊 Scores</h3>
            <div className="scores-grid">
              <div className="score-item">
                <label>Auto Score</label>
                <span className="score-value auto">{submission.autoScore || 0}</span>
              </div>
              <div className="score-item">
                <label>Manual Score</label>
                <span className="score-value manual">{submission.manualScore || 0}</span>
              </div>
              <div className="score-item">
                <label>Total Score</label>
                <span className="score-value total">{submission.totalScore || 0}</span>
              </div>
            </div>
          </div>

          {/* Grading Section */}
          <div className="grading-card">
            <h3>🎯 Grade Submission</h3>
            <div className="grading-controls">
              <div className="score-input-group">
                <label>Manual Score</label>
                <input 
                  type="number" 
                  value={manualScore} 
                  onChange={(e) => setManualScore(e.target.value)}
                  min="0"
                  max="100"
                />
              </div>
              <button className="btn-grade" onClick={gradeSubmission}>
                Submit Grade
              </button>
            </div>
          </div>

          {/* Answers */}
          <div className="answers-card">
            <h3>📝 Answers</h3>
            <div className="answers-list">
              {submission.answers.map((answer, index) => (
                <div key={index} className="answer-item">
                  <div className="answer-header">
                    <h4>Question {index + 1}</h4>
                    <span className="question-type">
                      {getQuestionType(answer.questionId).toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="question-text">
                    <p>{getQuestionText(answer.questionId)}</p>
                  </div>

                  <div className="answer-content">
                    <div className="answer-label">Submitted Answer:</div>
                    <div className="answer-value">
                      {formatAnswer(answer.answer, answer.questionId)}
                    </div>
                  </div>

                  {getQuestionType(answer.questionId) === 'short' && (
                    <div className="answer-notes">
                      <small>This is a subjective answer that requires manual grading</small>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}