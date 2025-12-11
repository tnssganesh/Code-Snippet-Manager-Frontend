import React, { useState, useEffect } from 'react';
import { useSnippetVault } from './SnippetVaultContext';
import SnippetCard from './SnippetCard'; 
import './MySnippets.css';

// Backend API Configuration
const API_BASE_URL = 'https://code-snippet-manager-backend.onrender.com/api';

/**
 * MySnippets component: Fetches and displays all snippets owned by the authenticated user.
 * Includes both public and private snippets with enhanced filtering and search.
 */
const MySnippets = () => {
  const { setRoute, token, user, getHeaders, showMessage } = useSnippetVault();
  const [snippets, setSnippets] = useState([]);
  const [filteredSnippets, setFilteredSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState('all');
  const [languageFilter, setLanguageFilter] = useState('all');

  // Fetch user snippets
  useEffect(() => {
    if (!token || !user) {
      setLoading(false);
      return;
    }

    const fetchUserSnippets = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/snippets/user`, { 
          headers: getHeaders() 
        });
        const data = await res.json();
        
        if (res.ok) {
          setSnippets(data);
          setFilteredSnippets(data);
        } else {
          setError(data.msg || 'Failed to fetch your snippets.');
          showMessage(data.msg || 'Failed to fetch your snippets.', 'error');
        }
      } catch (err) {
        setError('Network error: Could not fetch your snippets.');
        showMessage('Network error: Could not fetch your snippets.', 'error');
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserSnippets();
  }, [token, user, getHeaders, showMessage]);

  // Filter snippets based on search term and filters
  useEffect(() => {
    let filtered = snippets;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(snippet => 
        snippet.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        snippet.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
        snippet.language.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Visibility filter
    if (visibilityFilter !== 'all') {
      filtered = filtered.filter(snippet => snippet.visibility === visibilityFilter);
    }

    // Language filter
    if (languageFilter !== 'all') {
      filtered = filtered.filter(snippet => snippet.language === languageFilter);
    }

    setFilteredSnippets(filtered);
  }, [snippets, searchTerm, visibilityFilter, languageFilter]);

  // Get unique languages for filter dropdown
  const uniqueLanguages = ['all', ...new Set(snippets.map(snippet => snippet.language))];

  const handleDeleteSnippet = async (snippetId) => {
    if (!window.confirm("Are you sure you want to delete this snippet? This action cannot be undone.")) {
      return;
    }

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

      // Remove snippet from local state
      setSnippets(prev => prev.filter(snippet => snippet._id !== snippetId));
      showMessage('Snippet deleted successfully.', 'success');
    } catch (err) {
      showMessage('Network error during deletion.', 'error');
    }
  };

  if (!token || !user) {
    return (
      <div className="auth-required-message">
        <div className="auth-message-content">
          <h3>Authentication Required</h3>
          <p>You must be logged in to view your snippets.</p>
          <button 
            onClick={() => setRoute({ page: 'login' })}
            className="auth-action-button"
          >
            Login Now
          </button>
        </div>
      </div>
    );
  }
  
  if (loading) return <div className="loading-message">Loading your snippets...</div>;
  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <div className="my-snippets-container">
      <div className="snippets-header">
        <h2 className="my-snippets-title">
          My Personal Snippet Vault
          <span className="snippets-count">({snippets.length})</span>
        </h2>
        <button
          onClick={() => setRoute({ page: 'createSnippet' })}
          className="create-snippet-btn"
        >
          + New Snippet
        </button>
      </div>

      {/* Filters and Search */}
      <div className="snippets-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search snippets by title, tags, or language..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-group">
          <select
            value={visibilityFilter}
            onChange={(e) => setVisibilityFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Visibility</option>
            <option value="public">Public</option>
            <option value="private">Private</option>
          </select>

          <select
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Languages</option>
            {uniqueLanguages.filter(lang => lang !== 'all').map(language => (
              <option key={language} value={language}>
                {language.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Summary */}
      <div className="results-summary">
        Showing {filteredSnippets.length} of {snippets.length} snippets
        {(searchTerm || visibilityFilter !== 'all' || languageFilter !== 'all') && (
          <button 
            onClick={() => {
              setSearchTerm('');
              setVisibilityFilter('all');
              setLanguageFilter('all');
            }}
            className="clear-filters-btn"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Snippets Grid */}
      {filteredSnippets.length === 0 ? (
        <div className="no-snippets-message">
          {snippets.length === 0 ? (
            <>
              <h3>No Snippets Yet</h3>
              <p>You haven't created any snippets. Start building your collection!</p>
              <button 
                onClick={() => setRoute({ page: 'createSnippet' })}
                className="create-first-snippet-btn"
              >
                Create Your First Snippet
              </button>
            </>
          ) : (
            <>
              <h3>No Matching Snippets</h3>
              <p>Try adjusting your search or filters to find what you're looking for.</p>
            </>
          )}
        </div>
      ) : (
        <div className="snippets-grid">
          {filteredSnippets.map(snippet => (
            <SnippetCard 
              key={snippet._id} 
              snippet={snippet} 
              onDelete={handleDeleteSnippet}
              showDeleteAction={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MySnippets;