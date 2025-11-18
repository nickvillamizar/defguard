export const NETWORKS = {
  SEPOLIA: {
    name: 'Sepolia',
    chainId: 11155111,
    rpcUrl: process.env.REACT_APP_NETWORK_RPC || 'https://sepolia.infura.io/v3/',
    symbol: 'ETH',
    decimals: 18,
    explorer: 'https://sepolia.etherscan.io',
    faucet: 'https://sepoliafaucet.com'
  }
};

export const DEFAULT_NETWORK = NETWORKS.SEPOLIA;
export const GAS_LIMIT = 21000;