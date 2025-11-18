import React, { useState } from 'react';
import { Button, Card, Form, Alert } from 'react-bootstrap';
import { useWallet } from '../hooks/useWallet';
import { isValidPrivateKey } from '../utils/validation';

const ImportWallet = ({ onWalletImported }) => {
  const { importWallet, loading } = useWallet();
  const [privateKey, setPrivateKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState('');

  const handleImport = (e) => {
    e.preventDefault();
    setError('');

    if (!isValidPrivateKey(privateKey)) {
      setError('Invalid private key format. Must be 64 hexadecimal characters.');
      return;
    }

    try {
      importWallet(privateKey);
      onWalletImported();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h4 className="mb-4">Import Existing Wallet</h4>
        <p className="text-muted mb-4">
          Enter your private key to import an existing wallet
        </p>

        <Form onSubmit={handleImport}>
          <Form.Group className="mb-3">
            <Form.Label>Private Key</Form.Label>
            <div className="position-relative">
              <Form.Control
                type={showKey ? 'text' : 'password'}
                placeholder="0x..."
                value={privateKey}
                onChange={(e) => setPrivateKey(e.target.value)}
                required
                isInvalid={error && !isValidPrivateKey(privateKey)}
              />
              <Button
                variant="link"
                size="sm"
                className="position-absolute top-50 end-0 translate-middle-y"
                onClick={() => setShowKey(!showKey)}
                type="button"
              >
                {showKey ? '🙈' : '👁️'}
              </Button>
            </div>
            <Form.Text className="text-muted">
              Your private key will be encrypted and stored locally
            </Form.Text>
          </Form.Group>

          {error && <Alert variant="danger">{error}</Alert>}

          <Alert variant="warning" className="mb-3">
            <small>
              ⚠️ Never share your private key with anyone. We will never ask for it.
            </small>
          </Alert>

          <Button
            variant="primary"
            type="submit"
            disabled={loading || !privateKey}
            className="w-100"
          >
            {loading ? 'Importing...' : '📥 Import Wallet'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default ImportWallet;