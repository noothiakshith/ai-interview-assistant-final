import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import IntervieweePage from './pages/IntervieweePage';
import InterviewerPage from './pages/InterviewerPage';
import PasswordModal from './components/common/PasswordModal';

const App = () => {
  const [isInterviewerAuthenticated, setIsInterviewerAuthenticated] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const handleInterviewerClick = (e) => {
    if (!isInterviewerAuthenticated) {
      e.preventDefault();
      setShowPasswordModal(true);
    }
  };

  const handlePasswordSuccess = () => {
    setIsInterviewerAuthenticated(true);
  };

  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <div className="logo-container">
            <h1>Crisp AI</h1>
          </div>
          <nav className="app-nav">
            <NavLink 
              to="/" 
              className={({ isActive }) => (isActive ? 'active-link' : '')}
            >
              Interviewee
            </NavLink>
            <NavLink 
              to="/interviewer" 
              onClick={handleInterviewerClick}
              className={({ isActive }) => (isActive ? 'active-link' : '')}
            >
              Interviewer
            </NavLink>
          </nav>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<IntervieweePage />} />
            <Route 
              path="/interviewer" 
              element={isInterviewerAuthenticated ? <InterviewerPage /> : <IntervieweePage />} 
            />
          </Routes>
        </main>

        {showPasswordModal && (
          <PasswordModal 
            onClose={() => setShowPasswordModal(false)} 
            onSuccess={handlePasswordSuccess} 
          />
        )}
      </div>
    </Router>
  );
};

export default App;
