"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatCurrency, getDaysRemaining, calculatePercentage } from "@/lib/utils"
import { Plus, TrendingUp, TrendingDown, Calendar, Wallet } from "lucide-react"
import { QuickAddTransaction } from "./QuickAddTransaction"
import { PodOverview } from "./PodOverview"

// Mock data for development
const mockCurrentPod = {
  id: "1",
  name: "Pod 1",
  startDate: new Date("2024-01-15"),
  endDate: new Date("2024-01-25"),
  allocatedAmount: 15000,
  spentAmount: 8500,
  currency: "INR"
}

const mockSafeToSpend = 6500

const mockRecentTransactions = [
  {
    id: "1",
    description: "Grocery shopping",
    amount: 1200,
    type: "EXPENSE" as const,
    date: new Date("2024-01-20"),
    paymentMethod: "UPI" as const
  },
  {
    id: "2",
    description: "Salary",
    amount: 50000,
    type: "INCOME" as const,
    date: new Date("2024-01-15"),
    paymentMethod: "BANK_TRANSFER" as const
  }
]

export function Dashboard() {
  const [showQuickAdd, setShowQuickAdd] = useState(false)

  const daysRemaining = getDaysRemaining(mockCurrentPod.endDate)
  const spendingPercentage = calculatePercentage(mockCurrentPod.spentAmount, mockCurrentPod.allocatedAmount)

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Budget Buddy</h1>
          <p className="text-gray-600">Your personal finance companion</p>
        </div>
        <Button onClick={() => setShowQuickAdd(true)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Quick Add
        </Button>
      </div>

      {/* Safe to Spend Card */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-800">
            <Wallet className="h-6 w-6" />
            Safe to Spend
          </CardTitle>
          <CardDescription className="text-green-700">
            Available for the next {daysRemaining} days
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-green-900">
            {formatCurrency(mockSafeToSpend)}
          </div>
          <div className="mt-2 text-sm text-green-700">
            {formatCurrency(mockCurrentPod.spentAmount)} spent of {formatCurrency(mockCurrentPod.allocatedAmount)}
          </div>
        </CardContent>
      </Card>

      {/* Current Pod Overview */}
      <PodOverview pod={mockCurrentPod} />

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Spending Progress</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{spendingPercentage.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(mockCurrentPod.spentAmount)} of {formatCurrency(mockCurrentPod.allocatedAmount)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Days Remaining</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{daysRemaining}</div>
            <p className="text-xs text-muted-foreground">
              Pod ends {mockCurrentPod.endDate.toLocaleDateString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Average</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(mockSafeToSpend / Math.max(daysRemaining, 1))}
            </div>
            <p className="text-xs text-muted-foreground">
              Safe to spend per day
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Your latest spending and income</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockRecentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${
                    transaction.type === "INCOME" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                  }`}>
                    {transaction.type === "INCOME" ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="font-medium">{transaction.description}</p>
                    <p className="text-sm text-gray-500">
                      {transaction.date.toLocaleDateString()} • {transaction.paymentMethod}
                    </p>
                  </div>
                </div>
                <div className={`font-semibold ${
                  transaction.type === "INCOME" ? "text-green-600" : "text-red-600"
                }`}>
                  {transaction.type === "INCOME" ? "+" : "-"}{formatCurrency(transaction.amount)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Add Transaction Modal */}
      {showQuickAdd && (
        <QuickAddTransaction 
          onClose={() => setShowQuickAdd(false)}
          onAdd={(transaction) => {
            console.log("Added transaction:", transaction)
            setShowQuickAdd(false)
          }}
        />
      )}
    </div>
  )
}