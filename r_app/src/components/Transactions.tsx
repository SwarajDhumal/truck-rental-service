import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';

const Transactions: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">💳</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Transactions View Coming Soon
            </h3>
            <p className="text-gray-600">
              This page will show all your transactions with filtering and search capabilities.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Transactions;