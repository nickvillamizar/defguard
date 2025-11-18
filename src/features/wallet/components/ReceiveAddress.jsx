import React, { useState, useEffect, useRef } from 'react';
import { Card, Button, Alert } from 'react-bootstrap';
import QRCode from 'qrcode';
import { useWallet } from '../hooks/useWallet';
import { copyToClipboard } from '../utils/formatters';

const ReceiveAddress = () => {
  const { wallet } = useWallet();
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (wallet?.address && canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        wallet.address,
        {
          width: 200,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#ffffff'
          }
        },
        (error) => {
          if (error) console.error('QR Code generation error:', error);
        }
      );
    }
  }, [wallet?.address]);

  const handleCopy = async () => {
    const success = await copyToClipboard(wallet.address);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Card className="shadow-sm mb-4">
      <Card.Body>
        <h5 className="mb-4">Receive ETH</h5>

        <div className="text-center mb-4">
          <div className="d-inline-block p-3 bg-white rounded shadow-sm">
            <canvas ref={canvasRef}></canvas>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Your Address:</label>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              value={wallet.address}
              readOnly
            />
            <Button 
              variant="outline-primary"
              onClick={handleCopy}
            >
              {copied ? '✅ Copied!' : '📋 Copy'}
            </Button>
          </div>
        </div>

        <Alert variant="info" className="mb-0">
          <small>
            📱 Scan the QR code or share your address to receive ETH
          </small>
        </Alert>
      </Card.Body>
    </Card>
  );
};

export default ReceiveAddress;