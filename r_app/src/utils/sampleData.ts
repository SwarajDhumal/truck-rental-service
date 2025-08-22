import { Pod, Transaction, Bill, SafeToSpendData, User, BudgetSettings } from '../types';

export const sampleSettings: BudgetSettings = {
  currency: 'INR',
  paycheckFrequency: 'monthly',
  paycheckAmount: 50000,
  podDuration: 14,
  enableUPIParsing: true,
  enableSMSParsing: true,
  enableCashWallet: true,
};

export const sampleUser: User = {
  id: '1',
  name: 'Rahul Sharma',
  email: 'rahul@example.com',
  settings: sampleSettings,
  upcomingBills: [],
};

export const sampleTransactions: Transaction[] = [
  {
    id: '1',
    amount: 150,
    description: 'Lunch at office cafeteria',
    category: 'Food',
    date: new Date(2024, 0, 15),
    type: 'expense',
    isUPI: true,
    isCash: false,
  },
  {
    id: '2',
    amount: 80,
    description: 'Auto to metro station',
    category: 'Transport',
    date: new Date(2024, 0, 14),
    type: 'expense',
    isUPI: false,
    isCash: true,
  },
  {
    id: '3',
    amount: 500,
    description: 'Movie tickets',
    category: 'Entertainment',
    date: new Date(2024, 0, 13),
    type: 'expense',
    isUPI: true,
    isCash: false,
  },
];

export const samplePod: Pod = {
  id: '1',
  name: 'Mid-January Pod',
  startDate: new Date(2024, 0, 10),
  endDate: new Date(2024, 0, 24),
  budget: 15000,
  spent: 730,
  remaining: 14270,
  transactions: sampleTransactions,
  categories: [
    { id: '1', name: 'Food', budget: 4500, spent: 150, color: '#22c55e' },
    { id: '2', name: 'Transport', budget: 3000, spent: 80, color: '#3b82f6' },
    { id: '3', name: 'Entertainment', budget: 2250, spent: 500, color: '#f59e0b' },
    { id: '4', name: 'Shopping', budget: 3000, spent: 0, color: '#ef4444' },
    { id: '5', name: 'Other', budget: 2250, spent: 0, color: '#8b5cf6' },
  ],
};

export const sampleBills: Bill[] = [
  {
    id: '1',
    name: 'Electricity Bill',
    amount: 2500,
    dueDate: new Date(2024, 0, 25),
    category: 'Utilities',
    isRecurring: true,
    frequency: 'monthly',
    isPaid: false,
    reminderDays: 3,
  },
  {
    id: '2',
    name: 'Internet Bill',
    amount: 1200,
    dueDate: new Date(2024, 0, 20),
    category: 'Utilities',
    isRecurring: true,
    frequency: 'monthly',
    isPaid: false,
    reminderDays: 3,
  },
];

export const sampleSafeToSpend: SafeToSpendData = {
  amount: 14270,
  dailyAverage: 1427,
  daysRemaining: 10,
  lastUpdated: new Date(),
};