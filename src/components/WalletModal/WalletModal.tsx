import React from 'react';
import { useWallet } from '../../context/wallet';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({ isOpen, onClose }) => {
  const { connecting, error, connectWallet, disconnectWallet, account, initializing } = useWallet();

  if (!isOpen) return null;

  if (initializing) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-md">
          <div className="flex justify-center items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="ml-2">Checking wallet connection...</span>
          </div>
        </div>
      </div>
    );
  }

  const handleMetaMaskClick = async () => {
    try {
      await connectWallet();
      if (account) {
        onClose(); // Hide modal on successful connection
      }
    } catch (err) {
      // Keep modal open and show error
      console.error('Failed to connect wallet:', err);
    }
  };

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Connect Wallet</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        {error ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <p>{error}</p>
            {error.includes('install MetaMask') && (
              <a
                href="https://metamask.io/download/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline mt-2 block"
              >
                Install MetaMask
              </a>
            )}
          </div>
        ) : null}

        {account ? (
          <div className="space-y-4">
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              <p className="font-medium">Connected Wallet</p>
              <p className="text-sm mt-1">{truncateAddress(account)}</p>
            </div>
            <button
              onClick={() => {
                disconnectWallet();
                onClose();
              }}
              className="w-full flex items-center justify-center space-x-2 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition-colors"
            >
              <span>Disconnect Wallet</span>
            </button>
          </div>
        ) : (
          <button
            onClick={handleMetaMaskClick}
            disabled={connecting}
            className="w-full flex items-center justify-center space-x-2 bg-orange-500 text-white py-2 px-4 rounded hover:bg-orange-600 transition-colors disabled:bg-orange-300"
          >
            <span>{connecting ? 'Connecting...' : 'Connect MetaMask'}</span>
          </button>
        )}
      </div>
    </div>
  );
};