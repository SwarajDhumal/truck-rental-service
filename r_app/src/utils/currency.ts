export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatCurrencyCompact = (amount: number): string => {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(1)}Cr`;
  } else if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  } else if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return formatCurrency(amount);
};

export const parseCurrency = (value: string): number => {
  // Remove currency symbols and commas
  const cleanValue = value.replace(/[₹,\s]/g, '');
  return parseFloat(cleanValue) || 0;
};

export const calculatePercentage = (spent: number, budget: number): number => {
  if (budget === 0) return 0;
  return Math.round((spent / budget) * 100);
};

export const getRemainingDays = (endDate: Date): number => {
  const today = new Date();
  const timeDiff = endDate.getTime() - today.getTime();
  return Math.ceil(timeDiff / (1000 * 3600 * 24));
};

export const getDailyBudget = (remaining: number, daysLeft: number): number => {
  if (daysLeft <= 0) return 0;
  return remaining / daysLeft;
};