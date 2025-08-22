import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { useBudget } from '../contexts/BudgetContext';
import { formatCurrency } from '../utils/currency';

const RecentTransactions: React.FC = () => {
  const { state } = useBudget();
  const { transactions } = state;

  const recentTransactions = transactions
    .slice(-5)
    .reverse();

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      Food: '🍽️',
      Transport: '🚗',
      Shopping: '🛍️',
      Entertainment: '🎬',
      Bills: '📄',
      Healthcare: '🏥',
      Education: '📚',
      Other: '📦',
    };
    return icons[category] || '📦';
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-IN', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-gray-800 flex items-center justify-between">
          Recent Transactions
          {transactions.length > 0 && (
            <span className="text-sm font-normal text-gray-500">
              {transactions.length} total
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {recentTransactions.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💳</span>
            </div>
            <p className="text-gray-500">No transactions yet</p>
            <p className="text-sm text-gray-400 mt-1">
              Add your first expense to get started
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xl">
                    {getCategoryIcon(transaction.category)}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">
                      {transaction.description}
                    </p>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>{transaction.category}</span>
                      <span>•</span>
                      <span>{formatDate(transaction.date)}</span>
                      {transaction.isUPI && (
                        <>
                          <span>•</span>
                          <span className="text-blue-600">UPI</span>
                        </>
                      )}
                      {transaction.isCash && (
                        <>
                          <span>•</span>
                          <span className="text-green-600">Cash</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-red-600">
                    -{formatCurrency(transaction.amount)}
                  </p>
                </div>
              </div>
            ))}
            
            {transactions.length > 5 && (
              <div className="text-center pt-2">
                <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                  View all transactions →
                </button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentTransactions;