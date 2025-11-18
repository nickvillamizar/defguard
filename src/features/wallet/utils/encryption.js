import CryptoJS from 'crypto-js';

const ENCRYPTION_KEY = process.env.REACT_APP_ENCRYPTION_KEY || 'pharos-wallet-secure-key-2024';

export const encryptPrivateKey = (privateKey) => {
  try {
    if (!privateKey) throw new Error('Private key cannot be empty');
    return CryptoJS.AES.encrypt(privateKey, ENCRYPTION_KEY).toString();
  } catch (error) {
    console.error('Encryption error:', error);
    throw new Error('Failed to encrypt private key');
  }
};

export const decryptPrivateKey = (encryptedKey) => {
  try {
    if (!encryptedKey) throw new Error('Encrypted key cannot be empty');
    
    const bytes = CryptoJS.AES.decrypt(encryptedKey, ENCRYPTION_KEY);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    
    if (!decrypted) throw new Error('Decryption resulted in empty string');
    
    return decrypted;
  } catch (error) {
    console.error('Decryption error:', error);
    throw new Error('Failed to decrypt private key');
  }
};