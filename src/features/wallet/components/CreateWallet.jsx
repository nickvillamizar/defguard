import React, { useState } from 'react';
import { Button, Card, Alert, Form } from 'react-bootstrap';
import { useWallet } from '../hooks/useWallet';

const CreateWallet = ({ onWalletCreated }) => {
  const { createWallet, loading } = useWallet();
  const [newWallet, setNewWallet] = useState(null);
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = () => {
    try {
      setError('');
      const wallet = createWallet();
      setNewWallet(wallet);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleConfirm = () => {
    if (confirmed) {
      onWalletCreated();
    } else {
      setError('Please confirm you have saved your private key');
    }
  };

  if (newWallet) {
    return (
      <Card className="shadow-sm">
        <Card.Body>
          <h4 className="mb-4">Wallet Created Successfully! 🎉</h4>
          
          <Alert variant="danger" className="mb-4">
            <Alert.Heading>⚠️ IMPORTANT - Save Your Private Key</Alert.Heading>
            <p className="mb-0">
              This is the ONLY time you'll see your private key. 
              Store it securely - if you lose it, you lose access to your funds forever!
            </p>
          </Alert>

          <div className="mb-4">
            <label className="form-label fw-bold">Your Address:</label>
            <div className="p-3 bg-light rounded">
              <code className="text-break">{newWallet.address}</code>
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">Your Private Key:</label>
            <div className="p-3 bg-light rounded position-relative">
              <code className="text-break">
                {showPrivateKey ? newWallet.privateKey : '••••••••••••••••••••••••••••••••'}
              </code>
              <Button
                variant="link"
                size="sm"
                className="position-absolute top-0 end-0 m-2"
                onClick={() => setShowPrivateKey(!showPrivateKey)}
              >
                {showPrivateKey ? '🙈 Hide' : '👁️ Show'}
              </Button>
            </div>
          </div>

          <Form.Check
            type="checkbox"
            id="confirm-saved"
            label="I have saved my private key in a secure location"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mb-3"
          />

          {error && <Alert variant="warning">{error}</Alert>}

          <Button 
            variant="primary" 
            onClick={handleConfirm}
            disabled={!confirmed}
            className="w-100"
          >
            Continue to Wallet
          </Button>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm">
      <Card.Body className="text-center py-5">
        <h4 className="mb-4">Create New Wallet</h4>
        <p className="text-muted mb-4">
          Generate a new Ethereum wallet to start sending and receiving ETH
        </p>
        
        {error && <Alert variant="danger">{error}</Alert>}
        
        <Button
          variant="primary"
          size="lg"
          onClick={handleCreate}
          disabled={loading}
        >
          {loading ? 'Creating...' : '🔐 Create New Wallet'}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default CreateWallet;