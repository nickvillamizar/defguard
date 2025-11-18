import React, { useState } from 'react';
import { Container, Row, Col, Button, Card, Tab, Tabs } from 'react-bootstrap';
import { useWallet } from '../hooks/useWallet';
import CreateWallet from './CreateWallet';
import ImportWallet from './ImportWallet';
import WalletBalance from './WalletBalance';
import SendTransaction from './SendTransaction';
import ReceiveAddress from './ReceiveAddress';

const WalletDashboard = () => {
  const { wallet, disconnectWallet } = useWallet();
  const [activeTab, setActiveTab] = useState('create');

  // If no wallet connected, show create/import options
  if (!wallet) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="text-center mb-4">
              <h2>ETH Wallet</h2>
              <p className="text-muted">Create or import your Ethereum wallet</p>
            </div>

            <Tabs
              activeKey={activeTab}
              onSelect={(k) => setActiveTab(k)}
              className="mb-4"
              justify
            >
              <Tab eventKey="create" title="Create New">
                <CreateWallet 
                  onWalletCreated={() => window.location.reload()} 
                />
              </Tab>
              <Tab eventKey="import" title="Import Existing">
                <ImportWallet 
                  onWalletImported={() => window.location.reload()} 
                />
              </Tab>
            </Tabs>
          </Col>
        </Row>
      </Container>
    );
  }

  // If wallet is connected, show dashboard
  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <h2>My Wallet</h2>
            <Button 
              variant="outline-danger" 
              onClick={disconnectWallet}
            >
              🚪 Disconnect
            </Button>
          </div>
        </Col>
      </Row>

      <Row>
        <Col lg={6} className="mb-4">
          <WalletBalance />
          <ReceiveAddress />
        </Col>
        <Col lg={6} className="mb-4">
          <SendTransaction />
          
          <Card className="shadow-sm">
            <Card.Body>
              <h6 className="mb-3">Need Test ETH?</h6>
              <p className="small text-muted mb-2">
                Get free Sepolia ETH from a faucet to test transactions:
              </p>
              <Button
                variant="outline-primary"
                size="sm"
                href="https://sepoliafaucet.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                🚰 Get Test ETH
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default WalletDashboard;