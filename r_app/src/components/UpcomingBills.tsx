import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { useBudget } from '../contexts/BudgetContext';
import { formatCurrency } from '../utils/currency';

const UpcomingBills: React.FC = () => {
  const { state } = useBudget();
  const { bills } = state;

  const upcomingBills = bills
    .filter(bill => !bill.isPaid)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  const getDaysUntilDue = (dueDate: Date) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getDueDateColor = (daysUntil: number) => {
    if (daysUntil < 0) return 'text-red-600';
    if (daysUntil <= 3) return 'text-orange-600';
    if (daysUntil <= 7) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const getDueDateText = (daysUntil: number) => {
    if (daysUntil < 0) return `${Math.abs(daysUntil)} days overdue`;
    if (daysUntil === 0) return 'Due today';
    if (daysUntil === 1) return 'Due tomorrow';
    return `Due in ${daysUntil} days`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-gray-800 flex items-center justify-between">
          Upcoming Bills
          {bills.length > 0 && (
            <span className="text-sm font-normal text-gray-500">
              {bills.filter(b => !b.isPaid).length} pending
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {upcomingBills.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📄</span>
            </div>
            <p className="text-gray-500">No upcoming bills</p>
            <p className="text-sm text-gray-400 mt-1">
              Add bills to track due dates
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingBills.map((bill) => {
              const daysUntil = getDaysUntilDue(bill.dueDate);
              return (
                <div
                  key={bill.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <div>
                      <p className="font-medium text-gray-900">{bill.name}</p>
                      <p className={`text-xs ${getDueDateColor(daysUntil)}`}>
                        {getDueDateText(daysUntil)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      {formatCurrency(bill.amount)}
                    </p>
                    {bill.isRecurring && (
                      <p className="text-xs text-gray-500">Recurring</p>
                    )}
                  </div>
                </div>
              );
            })}
            
            {bills.length > 5 && (
              <div className="text-center pt-2">
                <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                  View all bills →
                </button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UpcomingBills;