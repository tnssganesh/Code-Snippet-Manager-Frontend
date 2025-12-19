// src/pages/PleaseLogin.jsx
import React from 'react';
import './PleaseLogin.css';

const PleaseLogin = () => {
  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Access Restricted</h1>
        <p className="subtitle">
          You’re trying to reach a protected dashboard.
        </p>

        <div className="divider" />

        <p className="description">
          To keep your snippets, code history, and private data secure,
          we require you to be authenticated. Logging in unlocks:
        </p>

        <ul className="features">
          <li>Personal code snippets & drafts</li>
          <li> snippet management</li>
          <li>Language-based organization</li>
          <li>Secure access across sessions</li>
        </ul>

        <p className="cta">
          Please log in to continue and take full control of your workspace.
        </p>
      </div>
    </div>
  );
};

export default PleaseLogin;

