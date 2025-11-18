import { useState, useCallback } from 'react';
import web3Service from '../services/web3Service';

export const useWeb3 = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getGasPrice = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const price = await web3Service.getGasPrice();
      return price;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const validateAddress = useCallback((address) => {
    return web3Service.isValidAddress(address);
  }, []);

  return {
    loading,
    error,
    getGasPrice,
    validateAddress
  };
};