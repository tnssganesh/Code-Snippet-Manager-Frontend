
import './App.css';

import React, { useState, useEffect, useCallback, useMemo, createContext, useContext } from 'react';
// In a standard setup, you would use imports like:
// import { SnippetVaultProvider, useSnippetVault } from './context/SnippetVaultContext';
// import Header from './components/Header';

// Mock Backend API Configuration
const API_BASE_URL = 'https://code-snippet-manager-backend.onrender.com';
// Mocked user ID to match client-side ownership checks
const MOCK_USER_ID = 'mock-user-id'; 

// =========================================================================
// 1. Context and Hooks (Simulating: frontend/context/SnippetVaultContext.jsx)
// =========================================================================

const SnippetVaultContext = createContext(null);

/**
 * Custom hook to consume the SnippetVault context.
 */
const useSnippetVault = () => useContext(SnippetVaultContext);

/**
 * Provider component to manage global application state (Authentication, Routing, Messages).
 */
const SnippetVaultProvider = ({ children }) => {
  const [route, setRoute] = useState({ page: 'dashboard', params: {} });
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState(null); 

  const showMessage = useCallback((msg, type = 'success') => {
    setMessage({ text: msg, type });
    setTimeout(() => setMessage(null), 3000);
  }, []);

  const getHeaders = useCallback(() => ({
    'Content-Type': 'application/json',
    'x-auth-token': token,
  }), [token]);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    showMessage('Logged out successfully.', 'success');
    setRoute({ page: 'dashboard', params: {} });
  }, [showMessage]);

  useEffect(() => {
    if (token) {
      // Mocked user data (simulating data returned from a token validation route)
      setUser({ id: MOCK_USER_ID, name: 'Authenticated User' });
    } else {
      setUser(null);
    }
  }, [token]);

  const contextValue = useMemo(() => ({
    route, setRoute,
    token, setToken,
    user, setUser,
    message, showMessage,
    handleLogout, getHeaders
  }), [route, setRoute, token, setToken, user, setUser, message, showMessage, handleLogout, getHeaders]);

  return (
    <SnippetVaultContext.Provider value={contextValue}>
      {children}
    </SnippetVaultContext.Provider>
  );
};


// =========================================================================
// 2. Components (Simulating: frontend/components/...)
// =========================================================================

// --- SnippetCard.jsx ---
const SnippetCard = ({ snippet }) => {
  const { setRoute } = useSnippetVault();
  return (
    <div
      onClick={() => setRoute({ page: 'snippetDetail', params: { snippetId: snippet._id } })}
      className="bg-gray-800 p-5 rounded-xl shadow-lg hover:shadow-2xl hover:bg-gray-700 transition duration-300 cursor-pointer border border-gray-700 transform hover:scale-[1.02] active:scale-100"
    >
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-white truncate w-4/5">{snippet.title}</h3>
        <span className="text-xs font-mono bg-indigo-500 text-white px-3 py-1 rounded-full shadow-md">{snippet.language}</span>
      </div>
      <p className="text-sm text-gray-400 mt-2">
        By: <span className="text-indigo-300">{snippet.user?.name || 'Unknown'}</span>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {snippet.tags && snippet.tags.slice(0, 3).map((tag, index) => (
          <span key={index} className="text-xs text-indigo-300 bg-gray-700 px-2 py-0.5 rounded-full">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

// --- Header.jsx ---
const Header = () => {
  const { user, setRoute, handleLogout } = useSnippetVault();
  return (
    <header className="bg-gray-900 shadow-xl fixed top-0 w-full z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button onClick={() => setRoute({ page: 'dashboard' })} className="flex items-center space-x-3">
            <svg className="w-6 h-6 text-indigo-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
            <span className="text-2xl font-bold text-white tracking-wider">SnippetVault</span>
          </button>
          <nav className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-gray-300 hidden sm:inline">Welcome, {user.name.split(' ')[0]}</span>
                <button
                  onClick={() => setRoute({ page: 'mySnippets' })}
                  className="px-3 py-1 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition duration-150"
                >
                  My Snippets
                </button>
                <button
                  onClick={() => setRoute({ page: 'createSnippet' })}
                  className="px-3 py-1 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-150"
                >
                  New Snippet
                </button>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1 text-sm font-medium text-indigo-400 border border-indigo-400 rounded-lg hover:bg-indigo-400 hover:text-gray-900 transition duration-150"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setRoute({ page: 'login' })}
                  className="px-3 py-1 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition duration-150"
                >
                  Login
                </button>
                <button
                  onClick={() => setRoute({ page: 'register' })}
                  className="px-3 py-1 text-sm font-medium text-indigo-400 rounded-lg border border-indigo-400 hover:bg-indigo-900 transition duration-150"
                >
                  Register
                </button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

// --- SyntaxHighlighter (Helper Component) ---
const SyntaxHighlighter = ({ code, language }) => {
    return (
        <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
            <div className="flex items-center p-3 bg-gray-900 border-b border-gray-700">
                <div className="flex space-x-2">
                    <span className="w-3 h-3 bg-red-500 rounded-full shadow-md"></span>
                    <span className="w-3 h-3 bg-yellow-500 rounded-full shadow-md"></span>
                    <span className="w-3 h-3 bg-green-500 rounded-full shadow-md"></span>
                </div>
                <p className="flex-1 text-center text-sm font-mono text-gray-400">
                    {`// ${language.toUpperCase()} Snippet`}
                </p>
            </div>
            <pre 
                className="p-6 text-sm overflow-x-auto font-mono leading-relaxed whitespace-pre-wrap"
                style={{ backgroundColor: '#282c34', color: '#abb2bf' }}
            >
                <code>
                    {code}
                </code>
            </pre>
        </div>
    );
};

// --- AuthForm.jsx ---
const AuthForm = ({ type }) => {
    const { setRoute, setToken, showMessage, setUser } = useSnippetVault();
    const [formData, setFormData] = useState({
        name: '', // only for register
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const isRegister = type === 'register';

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        
        const endpoint = isRegister ? 'register' : 'login';
        
        try {
            const res = await fetch(`${API_BASE_URL}/users/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(isRegister ? formData : { email: formData.email, password: formData.password })
            });

            const data = await res.json();
            
            if (!res.ok) {
                const errorMsg = data.errors ? data.errors[0].msg : data.msg || `Failed to ${type}`;
                setError(errorMsg);
                showMessage(errorMsg, 'error');
                return;
            }
            
            localStorage.setItem('token', data.token);
            setToken(data.token);
            setUser({ id: MOCK_USER_ID, name: isRegister ? formData.name : 'Authenticated User'});
            
            showMessage(`${isRegister ? 'Registration' : 'Login'} successful!`, 'success');
            setRoute({ page: 'dashboard' });

        } catch (err) {
            setError('A network error occurred.');
            showMessage('A network error occurred.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto p-8 bg-gray-800 rounded-xl shadow-2xl mt-10">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">
                {isRegister ? 'Create Account' : 'Sign In'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {isRegister && (
                    <div>
                        <label className="block text-sm font-medium text-gray-300">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="mt-1 block w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white transition duration-150"
                        />
                    </div>
                )}
                <div>
                    <label className="block text-sm font-medium text-gray-300">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white transition duration-150"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength={6}
                        className="mt-1 block w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white transition duration-150"
                    />
                </div>
                
                {error && <p className="text-red-400 text-sm mt-3">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-50"
                >
                    {loading ? 'Submitting...' : (isRegister ? 'Register' : 'Login')}
                </button>
            </form>
            <div className="text-center mt-4">
                <button
                    onClick={() => setRoute({ page: isRegister ? 'login' : 'register' })}
                    className="text-sm text-indigo-400 hover:text-indigo-300 transition"
                >
                    {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
                </button>
            </div>
        </div>
    );
};


// =========================================================================
// 3. Pages (Simulating: frontend/pages/...)
// =========================================================================

// --- Dashboard.jsx ---
const Dashboard = () => {
  const { setRoute } = useSnippetVault();
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
      } catch (err) {
        setError('Network error: Could not connect to API.');
      } finally {
        setLoading(false);
      }
    };
    fetchPublicSnippets();
  }, []);

  if (loading) return <div className="text-center text-indigo-400 p-10">Loading public snippets...</div>;
  if (error) return <div className="text-center text-red-400 p-10">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h2 className="text-3xl font-bold text-white mb-6 border-b border-indigo-700 pb-2">
        Public Snippets Feed
      </h2>
      {snippets.length === 0 ? (
        <p className="text-gray-400">No public snippets available. Be the first to share one!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {snippets.map(snippet => (
            <SnippetCard key={snippet._id} snippet={snippet} />
          ))}
        </div>
      )}
    </div>
  );
};

// --- MySnippets.jsx ---
const MySnippets = () => {
  const { setRoute, token, user, getHeaders } = useSnippetVault();
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token || !user) {
        setLoading(false);
        return;
    }
    const fetchUserSnippets = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/snippets/user`, { headers: getHeaders() });
        const data = await res.json();
        
        if (res.ok) {
          setSnippets(data);
        } else {
          setError(data.msg || 'Failed to fetch your snippets.');
        }
      } catch (err) {
        setError('Network error: Could not fetch your snippets.');
      } finally {
        setLoading(false);
      }
    };
    fetchUserSnippets();
  }, [token, user, getHeaders]);

  if (!token || !user) {
    return <div className="p-10 text-center text-red-400 text-xl">You must be logged in to view your snippets.</div>;
  }
  
  if (loading) return <div className="text-center text-indigo-400 p-10">Loading your snippets...</div>;
  if (error) return <div className="text-center text-red-400 p-10">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h2 className="text-3xl font-bold text-white mb-6 border-b border-indigo-700 pb-2">
        My Personal Snippet Vault
      </h2>
      {snippets.length === 0 ? (
        <p className="text-gray-400">You haven't created any snippets yet. Go create one!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {snippets.map(snippet => (
            <SnippetCard key={snippet._id} snippet={snippet} />
          ))}
        </div>
      )}
    </div>
  );
};

// --- SnippetForm.jsx ---
const SnippetForm = () => {
  const { setRoute, token, showMessage, user, route, getHeaders } = useSnippetVault();
  const isEditing = route.params.snippetId;
  const [formData, setFormData] = useState({
    title: '',
    code: '',
    language: 'javascript',
    tags: '',
    visibility: 'private'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const languages = ['javascript', 'python', 'html', 'css', 'json', 'markdown', 'typescript', 'java'];

  useEffect(() => {
    if (isEditing) {
      setLoading(true);
      const fetchSnippet = async () => {
        try {
          const res = await fetch(`${API_BASE_URL}/snippets/${isEditing}`, { headers: getHeaders() });
          const data = await res.json();
          
          if (res.ok) {
              setFormData({
                title: data.title,
                code: data.code,
                language: data.language,
                tags: data.tags.join(', '),
                visibility: data.visibility
              });
          } else {
            showMessage('Snippet not found or you do not have permission to edit.', 'error');
            setRoute({ page: 'dashboard' });
          }
        } catch (err) {
          showMessage('Failed to load snippet.', 'error');
          setRoute({ page: 'dashboard' });
        } finally {
          setLoading(false);
        }
      };
      fetchSnippet();
    }
  }, [isEditing, showMessage, setRoute, getHeaders]);


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const snippetData = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
    };

    try {
        const url = isEditing ? `${API_BASE_URL}/snippets/${isEditing}` : `${API_BASE_URL}/snippets`;
        const method = isEditing ? 'PUT' : 'POST';

        const res = await fetch(url, {
            method: method,
            headers: getHeaders(),
            body: JSON.stringify(snippetData)
        });

        const data = await res.json();

        if (!res.ok) {
            const errorMsg = data.errors ? data.errors[0].msg : data.msg || `Failed to ${isEditing ? 'update' : 'create'} snippet.`;
            setError(errorMsg);
            showMessage(errorMsg, 'error');
            return;
        }

        showMessage(`Snippet ${isEditing ? 'updated' : 'created'} successfully!`, 'success');
        setRoute({ page: 'snippetDetail', params: { snippetId: data._id } });

    } catch (err) {
        setError('A network error occurred.');
        showMessage('A network error occurred.', 'error');
    } finally {
        setLoading(false);
    }
  };

  if (!token) {
    return <div className="p-8 text-center text-red-400">Please log in to {isEditing ? 'edit' : 'create'} snippets.</div>;
  }
  
  if (loading && isEditing) {
    return <div className="p-8 text-center text-indigo-400">Loading snippet for editing...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-8 bg-gray-800 rounded-xl shadow-2xl">
      <h2 className="text-3xl font-bold text-white mb-6 border-b border-indigo-700 pb-2">
        {isEditing ? 'Edit Snippet' : 'Create New Snippet'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-300">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
            placeholder="e.g., Simple Mongoose Schema"
          />
        </div>

        <div>
          <label htmlFor="language" className="block text-sm font-medium text-gray-300">Language</label>
          <select
            id="language"
            name="language"
            value={formData.language}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
          >
            {languages.map(lang => (
                <option key={lang} value={lang}>{lang.toUpperCase()}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="code" className="block text-sm font-medium text-gray-300">Code Content</label>
          <textarea
            id="code"
            name="code"
            value={formData.code}
            onChange={handleChange}
            required
            rows="15"
            className="mt-1 block w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg font-mono text-sm text-white focus:ring-indigo-500 focus:border-indigo-500 resize-y transition duration-150"
            placeholder="// Paste your code here..."
          ></textarea>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-6">
            <div className="flex-1">
              <label htmlFor="tags" className="block text-sm font-medium text-gray-300">Tags (Comma separated)</label>
              <input
                type="text"
                id="tags"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                className="mt-1 block w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
                placeholder="e.g., node, express, api, jwt"
              />
            </div>
            <div className="flex-1">
              <label htmlFor="visibility" className="block text-sm font-medium text-gray-300">Visibility</label>
              <select
                id="visibility"
                name="visibility"
                value={formData.visibility}
                onChange={handleChange}
                className="mt-1 block w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
              >
                  <option value="private">Private (Only you can see)</option>
                  <option value="public">Public (Everyone can see)</option>
              </select>
            </div>
        </div>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 disabled:opacity-50"
        >
          {loading ? 'Processing...' : (isEditing ? 'Save Changes' : 'Create Snippet')}
        </button>
      </form>
    </div>
  );
};

// --- SnippetDetail.jsx ---
const SnippetDetail = () => {
  const { route, setRoute, showMessage, user, getHeaders } = useSnippetVault();
  const snippetId = route.params.snippetId;
  const [snippet, setSnippet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSnippet = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/snippets/${snippetId}`, { headers: getHeaders() });
      const data = await res.json();
      
      if (!res.ok) {
        setError(data.msg || 'Failed to fetch snippet.');
        showMessage(data.msg || 'Snippet access denied or not found.', 'error');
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
          setRoute({ page: 'mySnippets' });
          
      } catch (err) {
          showMessage('Network error during deletion.', 'error');
      }
  };

  if (loading) return <div className="text-center text-indigo-400 p-10">Loading snippet...</div>;
  if (error) return <div className="text-center text-red-400 p-10">{error}</div>;
  if (!snippet) return <div className="text-center text-gray-400 p-10">Snippet not found.</div>;

  // Ownership check: If the authenticated user ID matches the snippet's owner ID
  const isOwner = user && snippet.user && snippet.user._id === user.id;

  return (
    <div className="max-w-7xl mx-auto p-8 space-y-6">
      <div className="bg-gray-800 p-6 rounded-xl shadow-2xl border-t-4 border-indigo-500">
        <h1 className="text-4xl font-extrabold text-white">{snippet.title}</h1>
        <div className="flex justify-between items-center mt-3 border-b border-gray-700 pb-4 flex-wrap gap-4">
          <p className="text-gray-400 text-lg">
            By: <span className="text-indigo-300">{snippet.user?.name || 'Unknown'}</span>
          </p>
          <div className="flex space-x-3">
            <span className={`text-sm font-semibold px-4 py-1 rounded-full ${snippet.visibility === 'public' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-gray-900'}`}>
              {snippet.visibility.toUpperCase()}
            </span>
            <span className="text-sm font-semibold bg-gray-600 text-white px-4 py-1 rounded-full">
              {snippet.language}
            </span>
          </div>
        </div>

        {isOwner && (
            <div className='flex space-x-3 mt-4'>
                <button
                    onClick={() => setRoute({ page: 'createSnippet', params: { snippetId: snippet._id } })}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition transform hover:scale-[1.05]"
                >
                    Edit
                </button>
                <button
                    onClick={handleDelete}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition transform hover:scale-[1.05]"
                >
                    Delete
                </button>
            </div>
        )}

      </div>
      
      <div className='mt-8'>
        <SyntaxHighlighter code={snippet.code} language={snippet.language} />
      </div>

      <div className="flex flex-wrap gap-2 pt-4">
        {snippet.tags.map((tag, index) => (
          <span key={index} className="text-md text-indigo-300 bg-gray-700 px-3 py-1 rounded-full shadow-md">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};


// =========================================================================
// 4. Main App Router (Simulating: frontend/App.jsx)
// =========================================================================

const AppContent = () => {
    const { route, message } = useSnippetVault();

    const renderPage = useMemo(() => {
        // This switch statement acts as the client-side router
        switch (route.page) {
            case 'login':
                return <AuthForm type="login" />;
            case 'register':
                return <AuthForm type="register" />;
            case 'mySnippets':
                return <MySnippets />;
            case 'createSnippet':
                return <SnippetForm />;
            case 'snippetDetail':
                return <SnippetDetail />;
            case 'dashboard':
            default:
                return <Dashboard />;
        }
    }, [route.page]);

    return (
        <div className="min-h-screen bg-gray-900 font-inter">
            {/* Toast Notification/Message Area */}
            {message && (
                <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-xl text-white ${message.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
                    {message.text}
                </div>
            )}

            {/* Header (Always Visible) */}
            <Header />

            {/* Main Content Area (Padding for fixed header) */}
            <main className="pt-20 pb-8 min-h-[calc(100vh-80px)]">
                {renderPage}
            </main>
            
            {/* Footer (Simple, for aesthetic completion) */}
            <footer className="bg-gray-800 text-center py-4 text-gray-500 text-sm border-t border-gray-700">
                &copy; 2024 SnippetVault | MERN Stack Project
            </footer>
        </div>
    );
};


// Export the main App which wraps AppContent in the Provider
const App = () => (
    <SnippetVaultProvider>
        <AppContent />
    </SnippetVaultProvider>
);

export default App;
