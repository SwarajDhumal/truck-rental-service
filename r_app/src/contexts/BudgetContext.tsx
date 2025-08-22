import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { Pod, Transaction, Bill, SafeToSpendData, DailyCheckIn, User } from '../types';
import { sampleUser, samplePod, sampleTransactions, sampleBills, sampleSafeToSpend } from '../utils/sampleData';

interface BudgetState {
  user: User | null;
  currentPod: Pod | null;
  transactions: Transaction[];
  bills: Bill[];
  safeToSpend: SafeToSpendData | null;
  dailyCheckIns: DailyCheckIn[];
  isLoading: boolean;
  error: string | null;
}

type BudgetAction =
  | { type: 'SET_USER'; payload: User }
  | { type: 'SET_CURRENT_POD'; payload: Pod }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'UPDATE_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'ADD_BILL'; payload: Bill }
  | { type: 'UPDATE_BILL'; payload: Bill }
  | { type: 'DELETE_BILL'; payload: string }
  | { type: 'UPDATE_SAFE_TO_SPEND'; payload: SafeToSpendData }
  | { type: 'ADD_DAILY_CHECKIN'; payload: DailyCheckIn }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'LOAD_SAMPLE_DATA' };

const initialState: BudgetState = {
  user: null,
  currentPod: null,
  transactions: [],
  bills: [],
  safeToSpend: null,
  dailyCheckIns: [],
  isLoading: false,
  error: null,
};

const budgetReducer = (state: BudgetState, action: BudgetAction): BudgetState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_CURRENT_POD':
      return { ...state, currentPod: action.payload };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [...state.transactions, action.payload] };
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };
    case 'ADD_BILL':
      return { ...state, bills: [...state.bills, action.payload] };
    case 'UPDATE_BILL':
      return {
        ...state,
        bills: state.bills.map(b => (b.id === action.payload.id ? action.payload : b)),
      };
    case 'DELETE_BILL':
      return {
        ...state,
        bills: state.bills.filter(b => b.id !== action.payload),
      };
    case 'UPDATE_SAFE_TO_SPEND':
      return { ...state, safeToSpend: action.payload };
    case 'ADD_DAILY_CHECKIN':
      return { ...state, dailyCheckIns: [...state.dailyCheckIns, action.payload] };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'LOAD_SAMPLE_DATA':
      return {
        ...state,
        user: sampleUser,
        currentPod: samplePod,
        transactions: sampleTransactions,
        bills: sampleBills,
        safeToSpend: sampleSafeToSpend,
      };
    default:
      return state;
  }
};

const BudgetContext = createContext<{
  state: BudgetState;
  dispatch: React.Dispatch<BudgetAction>;
} | null>(null);

export const BudgetProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(budgetReducer, initialState);

  // Load sample data on mount for demonstration
  useEffect(() => {
    dispatch({ type: 'LOAD_SAMPLE_DATA' });
  }, []);

  return (
    <BudgetContext.Provider value={{ state, dispatch }}>
      {children}
    </BudgetContext.Provider>
  );
};

export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
};