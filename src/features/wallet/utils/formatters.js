export const shortenAddress = (address, chars = 4) => {
  if (!address) return '';
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
};

export const formatEthAmount = (amount, decimals = 4) => {
  if (!amount) return '0';
  return parseFloat(amount).toFixed(decimals);
};

export const formatGasPrice = (gwei) => {
  if (!gwei) return '0';
  return parseFloat(gwei).toFixed(2);
};

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy:', err);
    return false;
  }
};