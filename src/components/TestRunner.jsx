import React, {useEffect, useState} from 'react';
import API from '../api/api';
import { useParams, useNavigate } from 'react-router-dom';
import './TestRunner.css';

export default function TestRunner(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [meta, setMeta] = useState({ name:'', email:''});
  const [currentPage, setCurrentPage] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes in seconds
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [testStarted, setTestStarted] = useState(false); // New state to track if test has started
  const [formErrors, setFormErrors] = useState({ name: '', email: '' });

  const QUESTIONS_PER_PAGE = 4;

  useEffect(() => {
    API.get(`/tests/${id}`).then(r => {
      setTest(r.data.test);
    }).catch(() => {});
    
    // Load saved progress
    const saved = localStorage.getItem(`innoviii_answers_${id}`);
    if (saved) {
      try {
        const { meta: savedMeta, answers: savedAnswers, testStarted: savedTestStarted } = JSON.parse(saved);
        setMeta(savedMeta || { name: '', email: '' });
        setAnswers(savedAnswers || {});
        setTestStarted(savedTestStarted || false);
        if (savedTestStarted) {
          setTimeLeft(60 * 60); // Reset timer if test was started
        }
      } catch (e) {
        console.error('Error loading saved progress');
      }
    }
  }, [id]);

  // Timer effect - only start when test has started
  useEffect(() => {
    if (!testStarted || submitted) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [testStarted, submitted]);

  // Validate form fields
  const validateForm = () => {
    const errors = { name: '', email: '' };
    let isValid = true;

    if (!meta.name.trim()) {
      errors.name = 'Name is required';
      isValid = false;
    }

    if (!meta.email.trim()) {
      errors.email = 'Email is required';
      isValid = false;
    } else if (!isValidEmail(meta.email)) {
      errors.email = 'Please enter a valid email address';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  // Email validation function
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const startTest = () => {
    if (validateForm()) {
      setTestStarted(true);
      // Save that test has started
      localStorage.setItem(`innoviii_answers_${id}`, JSON.stringify({ 
        meta, 
        answers, 
        testStarted: true 
      }));
    }
  };

  const setAnswer = (qid, val) => {
    if (!testStarted) return;
    
    const newAnswers = { ...answers, [qid]: val };
    setAnswers(newAnswers);
    localStorage.setItem(`innoviii_answers_${id}`, JSON.stringify({ 
      meta, 
      answers: newAnswers, 
      testStarted 
    }));
  };

  const handleAutoSubmit = async () => {
    const payload = {
      takerName: meta.name.trim(),
      takerEmail: meta.email.trim(),
      answers: Object.keys(answers).map(k => ({ questionId: k, answer: answers[k] }))
    };
    
    try {
      await API.post(`/submissions/${id}/submit`, payload);
      localStorage.removeItem(`innoviii_answers_${id}`);
      setSubmitted(true);
    } catch (error) {
      console.error('Auto-submit failed:', error);
    }
  };

  const submitTest = async () => {
    const payload = {
      takerName: meta.name.trim(),
      takerEmail: meta.email.trim(),
      answers: Object.keys(answers).map(k => ({ questionId: k, answer: answers[k] }))
    };
    
    try {
      const res = await API.post(`/submissions/${id}/submit`, payload);
      localStorage.removeItem(`innoviii_answers_${id}`);
      setSubmitted(true);
    } catch (error) {
      alert('Error submitting test. Please try again.');
    }
  };

  const exitTest = () => {
    if (submitted) {
      navigate('/');
    } else {
      setShowExitConfirm(true);
    }
  };

  const confirmExit = () => {
    localStorage.removeItem(`innoviii_answers_${id}`);
    navigate('/');
  };

  const cancelExit = () => {
    setShowExitConfirm(false);
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentQuestions = () => {
    if (!test) return [];
    const startIndex = currentPage * QUESTIONS_PER_PAGE;
    return test.questions.slice(startIndex, startIndex + QUESTIONS_PER_PAGE);
  };

  const totalPages = test ? Math.ceil(test.questions.length / QUESTIONS_PER_PAGE) : 0;

  if(!test) return (
    <div className="test-loading">
      <div className="spinner"></div>
      <p>Loading test...</p>
    </div>
  );

  if (submitted) {
    return (
      <div className="submission-success">
        <div className="success-container">
          <div className="success-icon">✅</div>
          <h2>Test Submitted Successfully!</h2>
          <p>Thank you for completing the test. Your responses have been recorded.</p>
          <button className="btn-exit-success" onClick={exitTest}>
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  const currentQuestions = getCurrentQuestions();

  return (
    <div className="test-container">
      {/* Header */}
      <div className="test-header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <div className="test-info">
                <h1 className="test-title">{test.title}</h1>
                <p className="test-description">{test.description}</p>
              </div>
            </div>
            <div className="header-right">
              {testStarted && (
                <div className="timer">
                  <span className="timer-icon">⏱️</span>
                  <span className="timer-text">{formatTime(timeLeft)}</span>
                  <span className="timer-label">Time Remaining</span>
                </div>
              )}
              <div className="nav-actions">
                <button className="btn-home" onClick={() => navigate('/')}>
                  🏠 Home
                </button>
                <button className="btn-exit" onClick={exitTest}>
                  🚪 Exit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar - Only show when test has started */}
      {testStarted && (
        <div className="progress-section">
          <div className="container">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ 
                  width: `${((currentPage + 1) / totalPages) * 100}%` 
                }}
              ></div>
            </div>
            <div className="progress-info">
              <span>Page {currentPage + 1} of {totalPages}</span>
              <span>Questions: {test.questions.length}</span>
              <span>Total Time: 1 hour</span>
            </div>
          </div>
        </div>
      )}

      <div className="container">
        <div className="test-content">
          {/* User Info - Show until test starts */}
          {!testStarted && (
            <div className="user-info-card">
              <h3>📝 Before You Start</h3>
              <div className="user-form">
                <div className="form-group">
                  <label className="form-label">Your Full Name *</label>
                  <input 
                    className={`form-control ${formErrors.name ? 'error' : ''}`}
                    placeholder="Enter your full name"
                    value={meta.name} 
                    onChange={e => {
                      setMeta({...meta, name: e.target.value});
                      if (formErrors.name) {
                        setFormErrors({...formErrors, name: ''});
                      }
                    }}
                  />
                  {formErrors.name && (
                    <span className="error-text">{formErrors.name}</span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Your Email *</label>
                  <input 
                    className={`form-control ${formErrors.email ? 'error' : ''}`}
                    placeholder="Enter your email address"
                    value={meta.email} 
                    onChange={e => {
                      setMeta({...meta, email: e.target.value});
                      if (formErrors.email) {
                        setFormErrors({...formErrors, email: ''});
                      }
                    }}
                    type="email"
                  />
                  {formErrors.email && (
                    <span className="error-text">{formErrors.email}</span>
                  )}
                </div>
              </div>
              
              <div className="form-validation">
                {Object.values(formErrors).some(error => error) && (
                  <div className="validation-message">
                    <span className="validation-icon">⚠️</span>
                    Please fix the errors above to start the test.
                  </div>
                )}
              </div>
              
              <div className="info-note">
                * Required fields. You have 1 hour to complete this test once you start.
              </div>

              {/* Start Test Button */}
              <div className="start-test-section">
                <button 
                  className="btn-start-test"
                  onClick={startTest}
                >
                  🎯 Start Test
                </button>
              </div>
            </div>
          )}

          {/* Questions - Only show when test has started */}
          {testStarted && (
            <div className="questions-page">
              <div className="page-header">
                <h3>Page {currentPage + 1}</h3>
                <span className="page-info">
                  Questions {currentPage * QUESTIONS_PER_PAGE + 1} - {Math.min((currentPage + 1) * QUESTIONS_PER_PAGE, test.questions.length)}
                </span>
              </div>

              <div className="questions-grid">
                {currentQuestions.map((question, index) => (
                  <div className="question-card" key={question.id}>
                    <div className="question-header">
                      <h4>Question {currentPage * QUESTIONS_PER_PAGE + index + 1}</h4>
                      <span className="question-type">{question.type.toUpperCase()}</span>
                    </div>
                    
                    <div className="question-text">
                      <p>{question.text}</p>
                    </div>

                    <div className="answer-section">
                      { (question.type === 'mcq' || question.type === 'tf') && question.options && (
                        <div className="options-list">
                          {question.options.map((opt, idx) => (
                            <div className="option-item" key={idx}>
                              <input 
                                className="option-input" 
                                type="radio" 
                                name={question.id} 
                                id={question.id + '_' + idx}
                                onChange={() => setAnswer(question.id, idx)}
                                checked={answers[question.id] === idx}
                              />
                              <label className="option-label" htmlFor={question.id + '_' + idx}>
                                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                                <span className="option-text">{opt}</span>
                              </label>
                            </div>
                          ))}
                        </div>
                      )}

                      { question.type === 'multi' && question.options && (
                        <div className="options-list">
                          {question.options.map((opt, idx) => (
                            <div className="option-item" key={idx}>
                              <input 
                                className="option-input" 
                                type="checkbox" 
                                id={question.id + '_' + idx}
                                onChange={(e) => {
                                  const prev = Array.isArray(answers[question.id]) ? answers[question.id] : [];
                                  if(e.target.checked) {
                                    setAnswer(question.id, [...prev, idx]);
                                  } else {
                                    setAnswer(question.id, prev.filter(x => x !== idx));
                                  }
                                }}
                                checked={Array.isArray(answers[question.id]) && answers[question.id].includes(idx)}
                              />
                              <label className="option-label" htmlFor={question.id + '_' + idx}>
                                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                                <span className="option-text">{opt}</span>
                              </label>
                            </div>
                          ))}
                        </div>
                      )}

                      { question.type === 'short' && (
                        <textarea 
                          className="answer-textarea" 
                          placeholder="Type your detailed answer here..."
                          value={answers[question.id] || ''} 
                          onChange={e => setAnswer(question.id, e.target.value)}
                          rows={6}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="page-navigation">
                <button 
                  className="btn-nav prev"
                  onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
                  disabled={currentPage === 0}
                >
                  ← Previous Page
                </button>
                
                <div className="page-indicator">
                  Page {currentPage + 1} of {totalPages}
                </div>

                {currentPage < totalPages - 1 ? (
                  <button 
                    className="btn-nav next"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
                  >
                    Next Page →
                  </button>
                ) : (
                  <button className="btn-submit-final" onClick={submitTest}>
                    ✅ Submit Test
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>🚪 Exit Test</h3>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to exit the test?</p>
              <p><strong>All your progress will be lost!</strong></p>
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={cancelExit}>
                Cancel
              </button>
              <button className="btn-confirm-exit" onClick={confirmExit}>
                Yes, Exit Test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}