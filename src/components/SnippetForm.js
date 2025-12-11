import React, { useState, useEffect } from 'react';
import { useSnippetVault } from './SnippetVaultContext';
import './SnippetForm.css';

console.log('SnippetForm loaded');

// Mock Backend API Configuration
const API_BASE_URL = 'https://code-snippet-manager-backend.onrender.com/api';

// Languages list for dropdown
const languages = ['javascript', 'python', 'html', 'css', 'json', 'markdown', 'typescript', 'java'];

/**
 * SnippetForm component: Handles creating and editing snippets
 */
const SnippetForm = () => {
  const { setRoute, token, showMessage, user, route, getHeaders } = useSnippetVault();
 
  
  const [formData, setFormData] = useState({
    title: '',
    code: '',
    language: 'javascript',
    tags: '',
    visibility: 'private'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle fetching existing snippet data if editing
  

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const snippetData = {
        ...formData,
        // Convert comma-separated string back to array of strings
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
    };

    try {
        // Use PUT for editing, POST for creating
        const url = `${API_BASE_URL}/snippets`;
        const method =  'POST';

        const res = await fetch(url, {
            method: method,
            headers: getHeaders(),
            body: JSON.stringify(snippetData)
        });

        const data = await res.json();

        if (!res.ok) {
            // Handle validation/server errors
            const errorMsg = data.errors ? data.errors[0].msg : data.msg ||  "create snippet.";
            setError(errorMsg);
            showMessage(errorMsg, 'error');
            return;
        }

        showMessage(`Snippet  created successfully!`, 'success');
        // Redirect to the detail page of the new/updated snippet
        setRoute({ page: 'snippetDetail', params: { snippetId: data._id } });

    } catch (err) {
        setError('A network error occurred.');
        showMessage('A network error occurred.', 'error');
    } finally {
        setLoading(false);
    }
  };

  if (!token) {
    return <div className="auth-required-form">Please log in to create snippets.</div>;
  }
  
  if (loading ) {
    return <div className="loading-form">Loading snippet for editing...</div>;
  }

  return (
    <div className="snippet-form-container">
      <h2 className="form-title">
         'Create New Snippet'
      </h2>
      <form onSubmit={handleSubmit} className="snippet-form">
        <div className="form-group">
          <label htmlFor="title" className="form-label">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="form-input"
            placeholder="e.g., Simple Mongoose Schema"
          />
        </div>

        <div className="form-group">
          <label htmlFor="language" className="form-label">Language</label>
          <select
            id="language"
            name="language"
            value={formData.language}
            onChange={handleChange}
            required
            className="form-select"
          >
            {languages.map(lang => (
                <option key={lang} value={lang}>{lang.toUpperCase()}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="code" className="form-label">Code Content</label>
          <textarea
            id="code"
            name="code"
            value={formData.code}
            onChange={handleChange}
            required
            rows="15"
            className="form-textarea"
            placeholder="// Paste your code here..."
          ></textarea>
        </div>
        
        <div className="form-row">
            <div className="form-group flex-1">
              <label htmlFor="tags" className="form-label">Tags (Comma separated)</label>
              <input
                type="text"
                id="tags"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g., node, express, api, jwt"
              />
            </div>
            <div className="form-group flex-1">
              <label htmlFor="visibility" className="form-label">Visibility</label>
              <select
                id="visibility"
                name="visibility"
                value={formData.visibility}
                onChange={handleChange}
                className="form-select"
              >
                  <option value="private">Private (Only you can see)</option>
                  <option value="public">Public (Everyone can see)</option>
              </select>
            </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="submit-button"
        >
          {loading ? 'Processing...' : 'Create Snippet'}
        </button>
      </form>
    </div>
  );
};

export default SnippetForm;