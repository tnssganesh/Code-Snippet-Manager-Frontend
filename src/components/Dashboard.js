import React, { useState, useEffect } from 'react';
import { useSnippetVault } from './SnippetVaultContext';
import SnippetCard from './SnippetCard';
import PleaseLogin from './PleaseLogin';

import './Dashboard.css';

const API_BASE_URL = 'https://code-snippet-manager-backend.onrender.com/api';

const Dashboard = () => {
    const { setRoute, user } = useSnippetVault();
    const [snippets, setSnippets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

   // console.log('Dashboard loaded');
    

    useEffect(() => {
        const fetchPublicSnippets = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/snippets/public`);
                const data = await res.json();

                if (res.ok) {
                    setSnippets(data);
                } else {
                    setError(data.msg || 'Failed to fetch public snippets.');
                }
            } catch {
                setError('Network error: Could not connect to the API.');
            } finally {
                setLoading(false);
            }
        };

        fetchPublicSnippets();
    }, []);

    if (loading)
        return (
            <div className="dashboard-loading">
                Loading public snippets...
            </div>
        );

    if (error)
        return (
            <div className="dashboard-error">
                Error fetching data: {error}
            </div>
        );

    return (
        <div >
            {user ? (
                <div className="dashboard-container">
                     <h2 className="dashboard-title">Public Snippets Feed</h2>

            {snippets.length === 0 ? (
                <p className="dashboard-empty">
                    No public snippets available. Be the first to{' '}
                    <span onClick={() => setRoute({ page: 'createSnippet' })}>
                        create and share one
                    </span>
                    !
                </p>
            ) : (
                <div className="dashboard-grid">
                    {snippets.map((snippet) => (
                        <SnippetCard key={snippet._id} snippet={snippet} />
                    ))}
                </div>
            )}
                </div>
            ) : <PleaseLogin />}
           
           
        </div>
    );
};

export default Dashboard;
