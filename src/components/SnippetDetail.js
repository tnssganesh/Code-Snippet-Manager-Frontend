import React, { useState, useEffect, useCallback } from 'react';
import { useSnippetVault } from './SnippetVaultContext';
import './SnippetDetail.css';

// Mock Backend API Configuration
const API_BASE_URL = 'https://code-snippet-manager-backend.onrender.com/api';

// --- SyntaxHighlighter Helper Component (Defined Here to Resolve Router Dependency) ---

/**
 * SyntaxHighlighter component: Simulates a dark-themed code editor look.
 */
const SyntaxHighlighter = ({ code, language }) => {
    return (
        <div className="syntax-highlighter">
            {/* Editor Header (Mock Traffic Lights) */}
            <div className="syntax-header">
                <div className="traffic-lights">
                    <span className="traffic-light traffic-light-red"></span>
                    <span className="traffic-light traffic-light-yellow"></span>
                    <span className="traffic-light traffic-light-green"></span>
                </div>
                <p className="syntax-language">
                    {`// ${language.toUpperCase()} Snippet`}
                </p>
            </div>
            {/* Code Body */}
            <pre className="code-body">
                <code>
                    {code}
                </code>
            </pre>
        </div>
    );
};

// --- SnippetDetail Main Component ---

/**
 * SnippetDetail component: Displays the full code and allows owner actions (edit/delete).
 */
const SnippetDetail = () => {
  const { route, setRoute, showMessage, user, getHeaders } = useSnippetVault();
  const snippetId = route.params.snippetId;
  const [snippet, setSnippet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSnippet = useCallback(async () => {
    setLoading(true);
    try {
      // Pass token to check for private access and ownership
      const res = await fetch(`${API_BASE_URL}/snippets/${snippetId}`, { headers: getHeaders() });
      const data = await res.json();
      
      if (!res.ok) {
        setError(data.msg || 'Failed to fetch snippet.');
        showMessage(data.msg || 'Snippet access denied or not found.', 'error');
        // If fetch fails, redirect to dashboard (or previous page)
        setRoute({ page: 'dashboard' }); 
        return;
      }
      setSnippet(data);
    } catch (err) {
      setError('Network error while fetching snippet.');
      showMessage('Network error.', 'error');
    } finally {
      setLoading(false);
    }
  }, [snippetId, showMessage, setRoute, getHeaders]);

  useEffect(() => {
    if (snippetId) {
      fetchSnippet();
    }
  }, [snippetId, fetchSnippet]);
  
  const handleDelete = async () => {
      // NOTE: Using window.confirm() here as a quick replacement for a custom modal
      if (!window.confirm("Are you sure you want to delete this snippet? This action cannot be undone.")) return;
      
      try {
          const res = await fetch(`${API_BASE_URL}/snippets/${snippetId}`, {
              method: 'DELETE',
              headers: getHeaders(),
          });
          
          if (!res.ok) {
              const data = await res.json();
              showMessage(data.msg || 'Failed to delete snippet.', 'error');
              return;
          }
          
          showMessage('Snippet deleted successfully.', 'success');
          // Redirect to the user's snippet list after deletion
          setRoute({ page: 'mySnippets' });
          
      } catch (err) {
          showMessage('Network error during deletion.', 'error');
      }
  };

  if (loading) return <div className="loading-snippet">Loading snippet...</div>;
  if (error) return <div className="error-snippet">{error}</div>;
  if (!snippet) return <div className="not-found-snippet">Snippet not found.</div>;

  // Ownership check: If the authenticated user ID matches the snippet's owner ID
  // Note: user.id is the mock-user-id for client-side check
  const isOwner = user && snippet.user && snippet.user._id === user.id;

  return (
    <div className="snippet-detail-container">
      <div className="snippet-header">
        <h1 className="snippet-title">{snippet.title}</h1>
        <div className="snippet-meta">
          <p className="snippet-author">
            By: <span className="author-name">{snippet.user?.name || 'Unknown'}</span>
          </p>
          <div className="snippet-badges">
            <span className={`visibility-badge ${snippet.visibility === 'public' ? 'visibility-public' : 'visibility-private'}`}>
              {snippet.visibility.toUpperCase()}
            </span>
            <span className="language-badge">
              {snippet.language}
            </span>
          </div>
        </div>

        {isOwner && (
            <div className='owner-actions'>
                <button
                    onClick={() => setRoute({ page: 'createSnippet', params: { snippetId: snippet._id } })}
                    className="edit-button"
                >
                    Edit
                </button>
                <button
                    onClick={handleDelete}
                    className="delete-button"
                >
                    Delete
                </button>
            </div>
        )}

      </div>
      
      <div className='snippet-code'>
        <SyntaxHighlighter code={snippet.code} language={snippet.language} />
      </div>

      <div className="snippet-tags">
        {snippet.tags.map((tag, index) => (
          <span key={index} className="snippet-tag">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SnippetDetail;