import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { WalletProvider } from './context/wallet';
import { AppContent } from './components/AppContent';

function App() {
  return (
    <WalletProvider>
      <Router>
        <AppContent />
      </Router>
    </WalletProvider>
  );
}

export default App;