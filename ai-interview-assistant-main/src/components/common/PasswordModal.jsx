import React, { useState } from 'react';
import './PasswordModal.css';

const PasswordModal = ({ onClose, onSuccess }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (password === '1234') {
      onSuccess();
      onClose();
    } else {
      setError('Incorrect password');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Enter Password</h2>
        <p>Please enter the password to access the interviewer page.</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="password-input"
        />
        {error && <p className="error-message">{error}</p>}
        <div className="modal-actions">
          <button onClick={handleSubmit} className="submit-btn">Submit</button>
          <button onClick={onClose} className="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default PasswordModal;
