import React from 'react';
import { WalletDashboard } from '../features/wallet/components';
import '../features/wallet/styles/Wallet.css';

const Wallet = () => {
  return (
    <div className="wallet-page">
      <WalletDashboard />
    </div>
  );
};

export default Wallet;