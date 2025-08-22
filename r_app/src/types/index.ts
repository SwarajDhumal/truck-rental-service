export interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  date: Date;
  type: 'income' | 'expense';
  isUPI?: boolean;
  isCash?: boolean;
  location?: string;
  tags?: string[];
}

export interface Pod {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  budget: number;
  spent: number;
  remaining: number;
  transactions: Transaction[];
  categories: PodCategory[];
}

export interface PodCategory {
  id: string;
  name: string;
  budget: number;
  spent: number;
  color: string;
}

export interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: Date;
  category: string;
  isRecurring: boolean;
  frequency?: 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  isPaid: boolean;
  reminderDays?: number;
}

export interface SafeToSpendData {
  amount: number;
  dailyAverage: number;
  daysRemaining: number;
  lastUpdated: Date;
}

export interface DailyCheckIn {
  id: string;
  date: Date;
  mood: 'great' | 'good' | 'okay' | 'stressed';
  reflection: string;
  goals: string[];
  achievements: string[];
}

export interface BudgetSettings {
  currency: 'INR';
  paycheckFrequency: 'weekly' | 'bi-weekly' | 'monthly';
  paycheckAmount: number;
  podDuration: number; // in days, typically 10-15
  enableUPIParsing: boolean;
  enableSMSParsing: boolean;
  enableCashWallet: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  settings: BudgetSettings;
  currentPod?: Pod;
  upcomingBills: Bill[];
}