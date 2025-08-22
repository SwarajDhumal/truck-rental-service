import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import Button from './ui/Button';
import { useBudget } from '../contexts/BudgetContext';
import { Pod } from '../types';
import { formatCurrency, getRemainingDays } from '../utils/currency';

const PodManager: React.FC = () => {
  const { state, dispatch } = useBudget();
  const { currentPod } = state;
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [podName, setPodName] = useState('');
  const [budget, setBudget] = useState('');
  const [duration, setDuration] = useState('14');

  const handleCreatePod = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!podName || !budget) return;

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + parseInt(duration));

    const newPod: Pod = {
      id: Date.now().toString(),
      name: podName,
      startDate,
      endDate,
      budget: parseFloat(budget),
      spent: 0,
      remaining: parseFloat(budget),
      transactions: [],
      categories: [
        { id: '1', name: 'Food', budget: parseFloat(budget) * 0.3, spent: 0, color: '#22c55e' },
        { id: '2', name: 'Transport', budget: parseFloat(budget) * 0.2, spent: 0, color: '#3b82f6' },
        { id: '3', name: 'Entertainment', budget: parseFloat(budget) * 0.15, spent: 0, color: '#f59e0b' },
        { id: '4', name: 'Shopping', budget: parseFloat(budget) * 0.2, spent: 0, color: '#ef4444' },
        { id: '5', name: 'Other', budget: parseFloat(budget) * 0.15, spent: 0, color: '#8b5cf6' },
      ],
    };

    dispatch({ type: 'SET_CURRENT_POD', payload: newPod });
    
    // Reset form
    setPodName('');
    setBudget('');
    setDuration('14');
    setShowCreateForm(false);
  };

  if (!currentPod) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-gray-800">Budget Pods</CardTitle>
        </CardHeader>
        <CardContent>
          {!showCreateForm ? (
            <div className="text-center py-8">
              <div className="mb-4">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Create Your First Pod</h3>
                <p className="text-gray-600 mb-6">
                  Pods help you manage your budget in 10-15 day cycles, perfect for paycheck-based planning.
                </p>
              </div>
              <Button onClick={() => setShowCreateForm(true)}>
                Create Pod
              </Button>
            </div>
          ) : (
            <form onSubmit={handleCreatePod} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Pod Name
                </label>
                <input
                  type="text"
                  value={podName}
                  onChange={(e) => setPodName(e.target.value)}
                  placeholder="e.g., Mid-January Pod"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Budget (₹)
                </label>
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="10000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duration (days)
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="10">10 days</option>
                  <option value="14">14 days</option>
                  <option value="15">15 days</option>
                </select>
              </div>

              <div className="flex space-x-3">
                <Button type="submit" className="flex-1">
                  Create Pod
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    );
  }

  const daysRemaining = getRemainingDays(currentPod.endDate);
  const spentPercentage = ((currentPod.budget - currentPod.remaining) / currentPod.budget) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-gray-800 flex items-center justify-between">
          {currentPod.name}
          <span className="text-sm font-normal text-gray-600">
            {daysRemaining} days left
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Budget Overview */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-gray-900">
                {formatCurrency(currentPod.budget)}
              </div>
              <p className="text-xs text-gray-500">Total</p>
            </div>
            <div>
              <div className="text-lg font-semibold text-red-600">
                {formatCurrency(currentPod.budget - currentPod.remaining)}
              </div>
              <p className="text-xs text-gray-500">Spent</p>
            </div>
            <div>
              <div className="text-lg font-semibold text-green-600">
                {formatCurrency(currentPod.remaining)}
              </div>
              <p className="text-xs text-gray-500">Remaining</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Progress</span>
              <span>{Math.round(spentPercentage)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="h-3 rounded-full bg-primary-600 transition-all duration-300"
                style={{ width: `${Math.min(spentPercentage, 100)}%` }}
              />
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-700">Categories</h4>
            <div className="space-y-2">
              {currentPod.categories.map((category) => (
                <div key={category.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="text-sm text-gray-700">{category.name}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {formatCurrency(category.budget)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-2 pt-2">
            <Button variant="outline" size="sm" className="flex-1">
              Edit Pod
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              Rebalance
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PodManager;