export interface Transaction {
  id: string
  amount: number
  description: string
  category: string
  type: "income" | "expense"
  date: Date
  paymentMethod: "upi" | "cash" | "card" | "bank_transfer"
  merchant?: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Pod {
  id: string
  name: string
  startDate: Date
  endDate: Date
  budget: number
  spent: number
  categories: PodCategory[]
  status: "active" | "completed" | "overdue"
  createdAt: Date
}

export interface PodCategory {
  id: string
  name: string
  budget: number
  spent: number
  color: string
}

export interface Bill {
  id: string
  name: string
  amount: number
  dueDate: Date
  category: string
  isRecurring: boolean
  frequency?: "monthly" | "quarterly" | "yearly"
  status: "pending" | "paid" | "overdue"
  paymentMethod: "upi" | "cash" | "card" | "bank_transfer"
  createdAt: Date
}

export interface SafeToSpend {
  amount: number
  lastCalculated: Date
  breakdown: {
    income: number
    expenses: number
    savings: number
    bills: number
  }
}

export interface DailyCheckIn {
  id: string
  date: Date
  mood: "great" | "good" | "okay" | "bad"
  notes: string
  spendingFeeling: "confident" | "worried" | "neutral"
  goals: string[]
  createdAt: Date
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  currency: string
  timezone: string
  preferences: {
    notifications: boolean
    darkMode: boolean
    language: string
  }
  createdAt: Date
}

export interface BudgetStats {
  totalIncome: number
  totalExpenses: number
  totalSavings: number
  pendingBills: number
  safeToSpend: number
  podProgress: number
  monthlyTrend: {
    income: number[]
    expenses: number[]
    savings: number[]
  }
}