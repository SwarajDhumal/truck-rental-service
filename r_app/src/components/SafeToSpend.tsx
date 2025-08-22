import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { formatCurrency, getDailyBudget, getRemainingDays } from '../utils/currency';
import { useBudget } from '../contexts/BudgetContext';

const SafeToSpend: React.FC = () => {
  const { state } = useBudget();
  const { currentPod, safeToSpend } = state;

  if (!currentPod || !safeToSpend) {
    return (
      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Safe to Spend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500">No active pod found</p>
            <p className="text-sm text-gray-400 mt-2">Create a new pod to start tracking</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const daysRemaining = getRemainingDays(currentPod.endDate);
  const dailyBudget = getDailyBudget(safeToSpend.amount, daysRemaining);
  const spentPercentage = ((currentPod.budget - currentPod.remaining) / currentPod.budget) * 100;

  const getAmountColor = () => {
    if (spentPercentage < 50) return 'text-green-600';
    if (spentPercentage < 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProgressColor = () => {
    if (spentPercentage < 50) return 'bg-green-500';
    if (spentPercentage < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
      <CardHeader>
        <CardTitle className="text-green-800 flex items-center justify-between">
          Safe to Spend
          <span className="text-sm font-normal text-gray-600">
            {daysRemaining} days left
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Main Amount */}
          <div className="text-center">
            <div className={`text-3xl font-bold ${getAmountColor()}`}>
              {formatCurrency(safeToSpend.amount)}
            </div>
            <p className="text-sm text-gray-600 mt-1">Available to spend</p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Spent</span>
              <span>{Math.round(spentPercentage)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`}
                style={{ width: `${Math.min(spentPercentage, 100)}%` }}
              />
            </div>
          </div>

          {/* Daily Budget */}
          <div className="bg-white rounded-lg p-4 border border-green-100">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Daily budget</span>
              <span className="font-semibold text-gray-900">
                {formatCurrency(dailyBudget)}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Based on remaining days and budget
            </p>
          </div>

          {/* Pod Summary */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900">
                {formatCurrency(currentPod.budget)}
              </div>
              <p className="text-xs text-gray-500">Total budget</p>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900">
                {formatCurrency(currentPod.budget - currentPod.remaining)}
              </div>
              <p className="text-xs text-gray-500">Spent so far</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SafeToSpend;