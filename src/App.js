
import AppContent from './components/AppContent'
import {SnippetVaultProvider} from './components/SnippetVaultContext';
import './App.css';



// Export the main App which wraps AppContent in the Provider
const App = () => (
  <div>
    <SnippetVaultProvider>
      <AppContent />
    </SnippetVaultProvider>
        
    
    </div>
);

export default App;
