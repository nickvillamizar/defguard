import React, { createContext, useState, useEffect, useCallback } from 'react';
import web3Service from '../services/web3Service';
import { encryptPrivateKey, decryptPrivateKey } from '../utils/encryption';

export const WalletContext = createContext();

const STORAGE_KEY = 'pharos_wallet_encrypted';

export const WalletProvider = ({ children }) => {
  const [wallet, setWallet] = useState(null);
  const [balance, setBalance] = useState('0');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadWalletFromStorage();
  }, []);

  useEffect(() => {
    if (wallet?.address) {
      fetchBalance();
      const interval = setInterval(fetchBalance, 30000);
      return () => clearInterval(interval);
    }
  }, [wallet?.address]);

  const loadWalletFromStorage = () => {
    try {
      const encrypted = localStorage.getItem(STORAGE_KEY);
      if (encrypted) {
        const decrypted = decryptPrivateKey(encrypted);
        const walletData = web3Service.importWallet(decrypted);
        setWallet(walletData);
      }
    } catch (err) {
      console.error('Failed to load wallet:', err);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const saveWalletToStorage = (privateKey) => {
    try {
      const encrypted = encryptPrivateKey(privateKey);
      localStorage.setItem(STORAGE_KEY, encrypted);
    } catch (err) {
      throw new Error('Failed to save wallet');
    }
  };

  const createWallet = useCallback(() => {
    setLoading(true);
    setError(null);
    try {
      const newWallet = web3Service.createWallet();
      saveWalletToStorage(newWallet.privateKey);
      setWallet(newWallet);
      return newWallet;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const importWallet = useCallback((privateKey) => {
    setLoading(true);
    setError(null);
    try {
      const importedWallet = web3Service.importWallet(privateKey);
      saveWalletToStorage(importedWallet.privateKey);
      setWallet(importedWallet);
      return importedWallet;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchBalance = useCallback(async () => {
    if (!wallet?.address) return;
    
    try {
      const bal = await web3Service.getBalance(wallet.address);
      setBalance(bal);
    } catch (err) {
      console.error('Failed to fetch balance:', err);
    }
  }, [wallet?.address]);

  const sendTransaction = useCallback(async (toAddress, amount) => {
    if (!wallet?.privateKey) throw new Error('No wallet connected');
    
    setLoading(true);
    setError(null);
    try {
      const receipt = await web3Service.sendTransaction(
        wallet.privateKey,
        toAddress,
        amount
      );
      await fetchBalance();
      return receipt;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [wallet, fetchBalance]);

  const disconnectWallet = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setWallet(null);
    setBalance('0');
    setError(null);
  }, []);

  const value = {
    wallet,
    balance,
    loading,
    error,
    createWallet,
    importWallet,
    fetchBalance,
    sendTransaction,
    disconnectWallet
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};