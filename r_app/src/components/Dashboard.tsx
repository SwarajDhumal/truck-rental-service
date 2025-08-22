import React from 'react';
import SafeToSpend from './SafeToSpend';
import QuickAdd from './QuickAdd';
import PodManager from './PodManager';
import RecentTransactions from './RecentTransactions';
import UpcomingBills from './UpcomingBills';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to PaisaPod
        </h1>
        <p className="text-gray-600">
          Your India-first budgeting companion for stress-free money management
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Safe to Spend */}
        <div className="lg:col-span-1">
          <SafeToSpend />
        </div>

        {/* Middle Column - Pod Manager and Quick Add */}
        <div className="lg:col-span-1 space-y-6">
          <PodManager />
          <QuickAdd />
        </div>

        {/* Right Column - Recent Activity */}
        <div className="lg:col-span-1 space-y-6">
          <RecentTransactions />
          <UpcomingBills />
        </div>
      </div>

      {/* Daily Check-in Prompt */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Daily Check-in
            </h3>
            <p className="text-blue-700">
              How are you feeling about your spending today?
            </p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Check-in
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;