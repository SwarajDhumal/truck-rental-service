"use client"

import { useState } from "react"
import { SafeToSpendCard } from "@/components/dashboard/SafeToSpendCard"
import { PodCard } from "@/components/dashboard/PodCard"
import { QuickAddTransaction } from "@/components/transactions/QuickAddTransaction"
import { formatCurrency } from "@/lib/utils"
import { SafeToSpend, Pod, Transaction } from "@/types/budget"
import { Wallet, TrendingUp } from "lucide-react"

// Mock data for demonstration
const mockSafeToSpend: SafeToSpend = {
  amount: 8500,
  lastCalculated: new Date(),
  breakdown: {
    income: 45000,
    expenses: 28000,
    savings: 8000,
    bills: 500,
  },
}

const mockPods: Pod[] = [
  {
    id: "1",
    name: "January 1-15",
    startDate: new Date("2024-01-01"),
    endDate: new Date("2024-01-15"),
    budget: 15000,
    spent: 12000,
    status: "active",
    categories: [
      { id: "1", name: "Food", budget: 5000, spent: 4200, color: "#ef4444" },
      { id: "2", name: "Transport", budget: 3000, spent: 2800, color: "#3b82f6" },
      { id: "3", name: "Shopping", budget: 4000, spent: 3500, color: "#8b5cf6" },
      { id: "4", name: "Bills", budget: 3000, spent: 1500, color: "#f97316" },
    ],
    createdAt: new Date(),
  },
  {
    id: "2",
    name: "January 16-31",
    startDate: new Date("2024-01-16"),
    endDate: new Date("2024-01-31"),
    budget: 15000,
    spent: 0,
    status: "active",
    categories: [
      { id: "1", name: "Food", budget: 5000, spent: 0, color: "#ef4444" },
      { id: "2", name: "Transport", budget: 3000, spent: 0, color: "#3b82f6" },
      { id: "3", name: "Shopping", budget: 4000, spent: 0, color: "#8b5cf6" },
      { id: "4", name: "Bills", budget: 3000, spent: 0, color: "#f97316" },
    ],
    createdAt: new Date(),
  },
]

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [safeToSpend, setSafeToSpend] = useState<SafeToSpend>(mockSafeToSpend)
  const [pods] = useState<Pod[]>(mockPods)

  const handleAddTransaction = (transaction: Omit<Transaction, "id" | "createdAt" | "updatedAt">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setTransactions(prev => [newTransaction, ...prev])

    // Update safe-to-spend calculation
    const updatedBreakdown = { ...safeToSpend.breakdown }
    if (transaction.type === "income") {
      updatedBreakdown.income += transaction.amount
    } else {
      updatedBreakdown.expenses += transaction.amount
    }

    const newSafeToSpend = {
      amount: calculateSafeToSpend(
        updatedBreakdown.income,
        updatedBreakdown.expenses,
        updatedBreakdown.savings,
        updatedBreakdown.bills
      ),
      lastCalculated: new Date(),
      breakdown: updatedBreakdown,
    }

    setSafeToSpend(newSafeToSpend)
  }

  const calculateSafeToSpend = (
    income: number,
    expenses: number,
    savings: number,
    bills: number
  ): number => {
    return Math.max(0, income - expenses - savings - bills)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <Wallet className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-gray-900">BudgetBuddy</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">Welcome back!</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Safe to Spend & Quick Add */}
          <div className="lg:col-span-1 space-y-6">
            <SafeToSpendCard safeToSpend={safeToSpend} />
            <QuickAddTransaction onAddTransaction={handleAddTransaction} />
          </div>

          {/* Right Column - Pods */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Your Budget Pods</h2>
              <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                Create New Pod
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pods.map((pod) => (
                <PodCard key={pod.id} pod={pod} />
              ))}
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
              {transactions.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No transactions yet</p>
                  <p className="text-sm">Add your first transaction to get started</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {transactions.slice(0, 5).map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          transaction.type === "income" ? "bg-green-100" : "bg-red-100"
                        }`}>
                          {transaction.type === "income" ? (
                            <TrendingUp className="h-4 w-4 text-green-600" />
                          ) : (
                            <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{transaction.description}</p>
                          <p className="text-sm text-gray-500">{transaction.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${
                          transaction.type === "income" ? "text-green-600" : "text-red-600"
                        }`}>
                          {transaction.type === "income" ? "+" : "-"}{formatCurrency(transaction.amount)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {transaction.date.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
