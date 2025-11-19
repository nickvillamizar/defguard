# ETH Wallet UI - Technical Assessment
http://localhost:3000/wallet

## 🎯 Assessment Completed

**Time:** ~30 minutes  
**Task:** Create a basic ETH wallet UI with Web3.js for sending and receiving ETH  
**Status:** ✅ All requirements implemented

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
npm install web3@4.3.0 qrcode@1.5.3 crypto-js@4.2.0
```

### 2. Configure Environment
is already created but if you want a new key id is up to you 
Create `.env` file in root:
```env
REACT_APP_INFURA_KEY=your_infura_project_id
REACT_APP_NETWORK_RPC=https://sepolia.infura.io/v3/your_infura_project_id
REACT_APP_NETWORK_NAME=Sepolia
REACT_APP_CHAIN_ID=11155111
```

Get free Infura API key at: https://infura.io

### 3. Run the Application
```bash
npm start
```

### 4. Access the Wallet
```
http://localhost:3000/wallet
```

---

## ✨ Features Implemented

- ✅ **Create Wallet**: Generate new Ethereum wallet
- ✅ **Import Wallet**: Import existing wallet with private key
- ✅ **View Balance**: Real-time ETH balance display
- ✅ **Send ETH**: Send transactions with validation
- ✅ **Receive ETH**: Show address + QR code
- ✅ **Security**: Encrypted private key storage

---

## 📁 Project Structure
```
src/
├── features/wallet/           # Wallet feature module
│   ├── components/           # UI components
│   ├── context/              # Global state (Context API)
│   ├── hooks/                # Custom hooks
│   ├── services/             # Web3.js integration
│   ├── utils/                # Helpers (validation, encryption)
│   └── constants/            # Network config
├── pages/wallet.jsx          # Wallet page
├── App.js                    # Added /wallet route
└── index.js                  # Wrapped with WalletProvider
```

---

## 🔧 Technical Stack

- **React 19** - UI Framework
- **Web3.js 4.3.0** - Ethereum interaction
- **Bootstrap 5** - Styling
- **Crypto-JS** - Private key encryption
- **QRCode** - QR code generation
- **Sepolia Testnet** - Testing network

---

## 🧪 Testing

1. Get test ETH: https://sepoliafaucet.com
2. Create or import wallet at `/wallet`
3. View balance (auto-refreshes every 30s)
4. Send ETH to another address
5. View transaction on https://sepolia.etherscan.io

---

## 🔐 Security Features

- Private keys encrypted with AES before localStorage
- Input validation (addresses, amounts, keys)
- No server-side key transmission
- Testnet-only configuration

---

## 💡 Implementation Approach

**Architecture:** Clean separation of concerns
- **Service Layer**: Web3.js abstraction (`web3Service.js`)
- **State Management**: React Context API (`WalletContext.jsx`)
- **UI Components**: Modular, reusable components
- **Utils**: Validation, encryption, formatting

**Key Decisions:**
- Used Context API (lightweight, no external state library needed)
- Encrypted localStorage for wallet persistence
- Canvas-based QR codes (React 19 compatibility)
- Sepolia testnet (safe testing environment)

---

## 📦 New Dependencies
```json
{
  "web3": "^4.3.0",
  "qrcode": "^1.5.3",
  "crypto-js": "^4.2.0"
}
```

---

## 🐛 Notes

- **React 19 Compatibility**: Used `qrcode` (canvas) instead of `qrcode.react` due to peer dependency conflicts
- **Single Wallet**: Currently supports one active wallet at a time
- **Testnet Only**: Configured for Sepolia testnet

---

## 📝 Summary

This implementation demonstrates:
- ✅ Web3.js proficiency (wallet creation, transactions, balance queries)
- ✅ React best practices (hooks, context, component composition)
- ✅ Security awareness (encryption, validation)
- ✅ Clean code architecture
- ✅ Time-efficient problem solving

**Total Development Time:** ~30 minutes including testing

---

**License:** Apache-2.0