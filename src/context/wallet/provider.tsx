import React, { useState, useCallback, useEffect } from 'react';
import { WalletContext } from './context';
import type { WalletContextType, EthereumProvider } from './types';

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [initializing, setInitializing] = useState(true);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      setError('Please install MetaMask to connect your wallet');
      return;
    }

    try {
      setConnecting(true);
      setError(null);

      const ethereum = window.ethereum as EthereumProvider;
      const accounts = await ethereum.request<string[]>({
        method: 'eth_requestAccounts'
      });

      if (accounts && accounts.length > 0) {
        setAccount(accounts[0]);
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to connect wallet');
      }
    } finally {
      setConnecting(false);
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setError(null);
  }, []);

  const checkConnection = async () => {
    try {
      if (!window.ethereum) {
        setInitializing(false);
        return;
      }

      const ethereum = window.ethereum as EthereumProvider;
      const accounts = await ethereum.request<string[]>({
        method: 'eth_accounts'
      });
      
      if (accounts && accounts.length > 0) {
        setAccount(accounts[0]);
      }
    } catch (err) {
      console.error('Error checking wallet connection:', err);
    } finally {
      setInitializing(false);
    }
  };
  
  useEffect(() => {
    checkConnection();
  }, []);

  useEffect(() => {
    if (!window.ethereum) return;

    const ethereum = window.ethereum as EthereumProvider;
    const handleAccountsChanged = (...args: unknown[]) => {
      const accounts = args[0] as string[];
      if (accounts.length === 0) {
        setAccount(null);
      } else if (accounts[0] !== account) {
        setAccount(accounts[0]);
      }
    };

    ethereum.on('accountsChanged', handleAccountsChanged);

    return () => {
      if (window.ethereum) {
        const ethereum = window.ethereum as EthereumProvider;
        ethereum.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, [account]);

  const value: WalletContextType = {
    account,
    connecting,
    error,
    isConnected: !!account,
    initializing,
    connectWallet,
    disconnectWallet
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};