import React, { useState } from 'react';
import { Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useWallet } from '../hooks/useWallet';
import { useWeb3 } from '../hooks/useWeb3';
import { isValidAddress, isValidAmount, hasSufficientBalance } from '../utils/validation';

const SendTransaction = () => {
  const { balance, sendTransaction, loading } = useWallet();
  const { validateAddress } = useWeb3();
  const [toAddress, setToAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [txHash, setTxHash] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setTxHash('');

    // Validations
    if (!isValidAddress(toAddress)) {
      setError('Invalid recipient address');
      return;
    }

    if (!validateAddress(toAddress)) {
      setError('Invalid Ethereum address format');
      return;
    }

    if (!isValidAmount(amount)) {
      setError('Invalid amount');
      return;
    }

    if (!hasSufficientBalance(balance, amount, '0.001')) {
      setError('Insufficient balance (including gas fees)');
      return;
    }

    try {
      const receipt = await sendTransaction(toAddress, amount);
      setSuccess('Transaction sent successfully!');
      setTxHash(receipt.hash);
      setToAddress('');
      setAmount('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Card className="shadow-sm mb-4">
      <Card.Body>
        <h5 className="mb-4">Send ETH</h5>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Recipient Address</Form.Label>
            <Form.Control
              type="text"
              placeholder="0x..."
              value={toAddress}
              onChange={(e) => setToAddress(e.target.value)}
              required
              isInvalid={toAddress && !isValidAddress(toAddress)}
            />
            <Form.Control.Feedback type="invalid">
              Invalid Ethereum address
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Amount (ETH)</Form.Label>
            <Form.Control
              type="number"
              step="0.0001"
              placeholder="0.0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              isInvalid={amount && !isValidAmount(amount)}
            />
            <Form.Text className="text-muted">
              Available: {balance} ETH
            </Form.Text>
          </Form.Group>

          {error && <Alert variant="danger">{error}</Alert>}
          
          {success && (
            <Alert variant="success">
              {success}
              {txHash && (
                <div className="mt-2">
                  <small>
                    <a 
                      href={`https://sepolia.etherscan.io/tx/${txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on Etherscan
                    </a>
                  </small>
                </div>
              )}
            </Alert>
          )}

          <Button
            variant="primary"
            type="submit"
            disabled={loading || !toAddress || !amount}
            className="w-100"
          >
            {loading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Sending...
              </>
            ) : (
              '📤 Send Transaction'
            )}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default SendTransaction;