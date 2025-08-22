import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';

const Bills: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Bills</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bill Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📄</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Bills Management Coming Soon
            </h3>
            <p className="text-gray-600">
              Track recurring bills, set reminders, and never miss a payment.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Bills;