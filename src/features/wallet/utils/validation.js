export const isValidPrivateKey = (key) => {
  if (!key) return false;
  const cleanKey = key.replace('0x', '');
  return /^[0-9a-fA-F]{64}$/.test(cleanKey);
};

export const isValidAddress = (address) => {
  return /^0x[0-9a-fA-F]{40}$/.test(address);
};

export const isValidAmount = (amount) => {
  if (!amount || amount === '') return false;
  const num = parseFloat(amount);
  return !isNaN(num) && num > 0 && isFinite(num);
};

export const hasSufficientBalance = (balance, amount, gasCost = '0') => {
  const balanceNum = parseFloat(balance);
  const amountNum = parseFloat(amount);
  const gasNum = parseFloat(gasCost);
  
  return balanceNum >= (amountNum + gasNum);
};