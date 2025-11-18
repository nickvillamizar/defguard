import { Web3 } from 'web3';
import { DEFAULT_NETWORK, GAS_LIMIT } from '../constants/networks';

class Web3Service {
  constructor() {
    this.web3 = new Web3(new Web3.providers.HttpProvider(DEFAULT_NETWORK.rpcUrl));
  }

  createWallet() {
    try {
      const account = this.web3.eth.accounts.create();
      return {
        address: account.address,
        privateKey: account.privateKey
      };
    } catch (error) {
      throw new Error(`Failed to create wallet: ${error.message}`);
    }
  }

  importWallet(privateKey) {
    try {
      const formattedKey = privateKey.startsWith('0x') ? privateKey : `0x${privateKey}`;
      const account = this.web3.eth.accounts.privateKeyToAccount(formattedKey);
      return {
        address: account.address,
        privateKey: account.privateKey
      };
    } catch (error) {
      throw new Error(`Failed to import wallet: ${error.message}`);
    }
  }

  async getBalance(address) {
    try {
      const balanceWei = await this.web3.eth.getBalance(address);
      const balanceEth = this.web3.utils.fromWei(balanceWei, 'ether');
      return balanceEth;
    } catch (error) {
      throw new Error(`Failed to get balance: ${error.message}`);
    }
  }

  async sendTransaction(fromPrivateKey, toAddress, amountEth) {
    try {
      const account = this.web3.eth.accounts.privateKeyToAccount(fromPrivateKey);
      const fromAddress = account.address;
      
      const gasPrice = await this.web3.eth.getGasPrice();
      const nonce = await this.web3.eth.getTransactionCount(fromAddress, 'pending');
      const amountWei = this.web3.utils.toWei(amountEth.toString(), 'ether');
      
      const tx = {
        from: fromAddress,
        to: toAddress,
        value: amountWei,
        gas: GAS_LIMIT,
        gasPrice: gasPrice,
        nonce: nonce,
        chainId: DEFAULT_NETWORK.chainId
      };
      
      const signedTx = await this.web3.eth.accounts.signTransaction(tx, fromPrivateKey);
      const receipt = await this.web3.eth.sendSignedTransaction(signedTx.rawTransaction);
      
      return {
        hash: receipt.transactionHash,
        status: receipt.status,
        blockNumber: receipt.blockNumber,
        gasUsed: receipt.gasUsed.toString()
      };
    } catch (error) {
      throw new Error(`Transaction failed: ${error.message}`);
    }
  }

  async getGasPrice() {
    try {
      const gasPrice = await this.web3.eth.getGasPrice();
      return this.web3.utils.fromWei(gasPrice, 'gwei');
    } catch (error) {
      throw new Error(`Failed to get gas price: ${error.message}`);
    }
  }

  isValidAddress(address) {
    return this.web3.utils.isAddress(address);
  }
}

export default new Web3Service();