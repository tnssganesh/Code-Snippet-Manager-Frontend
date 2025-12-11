import React from 'react';
import { useSnippetVault } from './SnippetVaultContext';
import './Header.css';

const Header = () => {
  const { user, setRoute, handleLogout } = useSnippetVault();

  return (
    <header className="app-header">
      <div className="header-inner">

        {/* Logo */}
        <button
          onClick={() => setRoute({ page: 'dashboard' })}
          className="header-logo"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
          </svg>
          <span className="header-logo-text">SnippetVault</span>
        </button>

        {/* Navigation */}
        <nav className="header-nav">
          {user ? (
            <>
              <span className="header-welcome">Welcome, {user.name.split(' ')[0]}</span>

              <button
                onClick={() => setRoute({ page: 'mySnippets' })}
                className="header-btn btn-indigo"
              >
                My Snippets
              </button>

              <button
                onClick={() => setRoute({ page: 'createSnippet' })}
                className="header-btn btn-green"
              >
                New Snippet
              </button>

              <button
                onClick={handleLogout}
                className="header-btn btn-outline"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setRoute({ page: 'login' })}
                className="header-btn btn-indigo"
              >
                Login
              </button>

              <button
                onClick={() => setRoute({ page: 'register' })}
                className="header-btn btn-outline-light"
              >
                Register
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
