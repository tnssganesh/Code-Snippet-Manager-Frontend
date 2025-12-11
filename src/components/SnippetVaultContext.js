import React, { useState, useEffect, useCallback, useMemo, createContext, useContext } from 'react';

// Mock Backend API Configuration (Repeat here for context module independence)
const API_BASE_URL = 'https://code-snippet-manager-backend.onrender.com/api';
const MOCK_USER_ID = 'mock-user-id'; 

// =========================================================================
// 1. Context and Hooks
// =========================================================================

const SnippetVaultContext = createContext(null);

/**
 * Custom hook to consume the SnippetVault context.
 * Used by all components that need global state access.
 */
export const useSnippetVault = () => useContext(SnippetVaultContext);

/**
 * Provider component to manage global application state.
 */
export const SnippetVaultProvider = ({ children }) => {
  // Global State Definitions
  const [route, setRoute] = useState({ page: 'dashboard', params: {} });
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState(null); 

  // --- Utility Functions ---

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

  // --- Auth Effect ---

  useEffect(() => {
    
    if (token) {
      // Mocked user data (replace with actual token decoding/verification in a real app)
      setUser({ id: MOCK_USER_ID, name: 'Authenticated User' });
    } else {
      setUser(null);
    }
  }, [token]);

  // --- Context Value Memoization ---
  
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