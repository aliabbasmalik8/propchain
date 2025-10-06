import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useWallet } from '../context/wallet';
import { WalletModal } from '../components/WalletModal/WalletModal';
import { Navbar } from '../components/Layout/Navbar';
import { HomePage } from '../pages/HomePage';
import { ListingsPage } from '../pages/ListingsPage';
import { PropertyDetailPage } from '../pages/PropertyDetailPage';
import { FavoritesPage } from '../pages/FavoritesPage';
import { DashboardPage } from '../pages/DashboardPage';

export const AppContent: React.FC = () => {
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [favorites, setFavorites] = useState(['1', '4']);
  const navigate = useNavigate();
  const { account, isConnected } = useWallet();

  const handleConnectWallet = () => {
    setIsWalletModalOpen(true);
  };

  const handleToggleFavorite = (propertyId: string) => {
    setFavorites(prev => 
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handlePropertyClick = (propertyId: string) => {
    navigate(`/property/${propertyId}`);
  };

  return (
    <>
      <Navbar 
        onConnectWallet={handleConnectWallet}
        walletConnected={isConnected}
        walletAddress={account}
      />
      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
      />
      
      <Routes>
        <Route 
          path="/" 
          element={
            <HomePage 
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          } 
        />
        <Route 
          path="/listings" 
          element={
            <ListingsPage 
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          } 
        />
        <Route 
          path="/property/:id" 
          element={<PropertyDetailPage onToggleFavorite={handleToggleFavorite} />} 
        />
        <Route 
          path="/favorites" 
          element={
            <FavoritesPage 
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            <DashboardPage 
              walletConnected={isConnected}
              onConnectWallet={handleConnectWallet}
              walletAddress={account}
            />
          } 
        />
      </Routes>
    </>
  );
};