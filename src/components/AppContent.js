import React, { useMemo } from 'react';
import { useSnippetVault } from './SnippetVaultContext'; 
import './AppContent.css';

// --- Component Imports ---
// NOTE: All these files must exist in the relative path shown below.
// Pages are in the '../pages/' directory.
import Dashboard from './Dashboard';
import MySnippets from './MySnippets';
import SnippetDetail from './SnippetDetail';
// Header is in the current directory 
import Header from './Header'; 
// FIX: SnippetForm and AuthForm are assumed to be in the current directory (./)
import SnippetForm from './SnippetForm';
import AuthForm from './AuthForm';
import PleaseLogin from './PleaseLogin';

/**
 * AppContent acts as the main application router and top-level layout component.
 * It consumes the global state from SnippetVaultContext.
 */
const AppContent = () => {
    // Consume state and handlers from context
    const { user,route, message } = useSnippetVault();

    // Use useMemo for the routing logic for performance
    const renderPage = useMemo(() => {
       // console.log('Current Route:', route.page);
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
                //console.log(user,"in appcontent");
                return  <Dashboard /> ;
        }
    }, [route.page]); 

    return (
        <div className="app-content">
            {/* Toast Notification/Message Area */}
            {message && (
                <div className={`toast-message ${message.type === 'success' ? 'toast-success' : 'toast-error'}`}>
                    {message.text}
                </div>
            )}

            {/* Header  (Always Visible) */}
           <Header />
           

            {/* Main Content Area (Padding for fixed header) */}
            <main className="main-content">
                {renderPage}
                
            </main>
            
            {/* Footer (Simple, for aesthetic completion) */}
            <footer className="app-footer">
                &copy; 2024 SnippetVault | MERN Stack Project
            </footer>
        </div>
    );
};

export default AppContent;