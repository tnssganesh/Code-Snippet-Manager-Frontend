import React from 'react';
import { useSnippetVault } from './SnippetVaultContext';
import './SnippetCard.css';

/**
 * SnippetCard component: Displays a single snippet preview.
 */
const SnippetCard = ({ snippet }) => {
  const { setRoute } = useSnippetVault();
  
  return (
    <div
      onClick={() => setRoute({ page: 'snippetDetail', params: { snippetId: snippet._id } })}
      className="snippet-card"
    >
      <div className="snippet-card-header">
        <h3 className="snippet-title">{snippet.title}</h3>
        <span className="snippet-language">{snippet.language}</span>
      </div>
      <p className="snippet-author">
        By: <span className="author-name">{snippet.user?.name || 'Unknown'}</span>
      </p>
      <div className="snippet-tags">
        {snippet.tags && snippet.tags.slice(0, 3).map((tag, index) => (
          <span key={index} className="snippet-tag">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SnippetCard;