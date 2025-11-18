import React from 'react';
import { Card, Button, Spinner } from 'react-bootstrap';
import { useWallet } from '../hooks/useWallet';
import { shortenAddress, formatEthAmount } from '../utils/formatters';

const WalletBalance = () => {
  const { wallet, balance, loading, fetchBalance } = useWallet();

  return (
    <Card className="shadow-sm mb-4">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Balance</h5>
          <Button 
            variant="outline-primary" 
            size="sm"
            onClick={fetchBalance}
            disabled={loading}
          >
            {loading ? <Spinner animation="border" size="sm" /> : '🔄 Refresh'}
          </Button>
        </div>

        <div className="text-center py-4">
          <h2 className="display-4 mb-2">
            {formatEthAmount(balance)} <span className="text-muted fs-4">ETH</span>
          </h2>
          <p className="text-muted mb-0">
            <small>{shortenAddress(wallet?.address)}</small>
          </p>
        </div>

        <div className="bg-light p-3 rounded">
          <small className="text-muted">
            <strong>Network:</strong> Sepolia Testnet
          </small>
        </div>
      </Card.Body>
    </Card>
  );
};

export default WalletBalance;