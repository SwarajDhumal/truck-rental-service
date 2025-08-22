"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, Plus, Minus, CreditCard, Smartphone, Wallet } from "lucide-react"

interface Transaction {
  description: string
  amount: number
  type: "EXPENSE" | "INCOME"
  paymentMethod: "CASH" | "UPI" | "CARD" | "BANK_TRANSFER" | "WALLET"
  category?: string
}

interface QuickAddTransactionProps {
  onClose: () => void
  onAdd: (transaction: Transaction) => void
}

const paymentMethods = [
  { id: "CASH", label: "Cash", icon: Wallet },
  { id: "UPI", label: "UPI", icon: Smartphone },
  { id: "CARD", label: "Card", icon: CreditCard },
  { id: "BANK_TRANSFER", label: "Bank Transfer", icon: Wallet },
  { id: "WALLET", label: "Digital Wallet", icon: Smartphone },
]

const quickCategories = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Healthcare",
  "Education",
  "Travel",
  "Other"
]

export function QuickAddTransaction({ onClose, onAdd }: QuickAddTransactionProps) {
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [type, setType] = useState<"EXPENSE" | "INCOME">("EXPENSE")
  const [paymentMethod, setPaymentMethod] = useState<Transaction["paymentMethod"]>("UPI")
  const [category, setCategory] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!description || !amount) return

    const transaction: Transaction = {
      description,
      amount: parseFloat(amount),
      type,
      paymentMethod,
      category: category || undefined
    }

    onAdd(transaction)
  }

  const handleQuickAmount = (quickAmount: number) => {
    setAmount(quickAmount.toString())
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Quick Add Transaction</CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <CardDescription>Add a transaction quickly</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Transaction Type */}
            <div className="flex gap-2">
              <Button
                type="button"
                variant={type === "EXPENSE" ? "default" : "outline"}
                onClick={() => setType("EXPENSE")}
                className="flex-1"
              >
                <Minus className="h-4 w-4 mr-2" />
                Expense
              </Button>
              <Button
                type="button"
                variant={type === "INCOME" ? "default" : "outline"}
                onClick={() => setType("INCOME")}
                className="flex-1"
              >
                <Plus className="h-4 w-4 mr-2" />
                Income
              </Button>
            </div>

            {/* Amount Input */}
            <div>
              <label className="block text-sm font-medium mb-2">Amount (₹)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                step="0.01"
                min="0"
                required
              />
              
              {/* Quick Amount Buttons */}
              <div className="flex flex-wrap gap-2 mt-2">
                {[100, 200, 500, 1000, 2000, 5000].map((quickAmount) => (
                  <Button
                    key={quickAmount}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickAmount(quickAmount)}
                  >
                    ₹{quickAmount}
                  </Button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What was this for?"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-sm font-medium mb-2">Payment Method</label>
              <div className="grid grid-cols-2 gap-2">
                {paymentMethods.map((method) => {
                  const Icon = method.icon
                  return (
                    <Button
                      key={method.id}
                      type="button"
                      variant={paymentMethod === method.id ? "default" : "outline"}
                      onClick={() => setPaymentMethod(method.id as Transaction["paymentMethod"])}
                      className="justify-start"
                    >
                      <Icon className="h-4 w-4 mr-2" />
                      {method.label}
                    </Button>
                  )
                })}
              </div>
            </div>

            {/* Category (Optional) */}
            <div>
              <label className="block text-sm font-medium mb-2">Category (Optional)</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select a category</option>
                {quickCategories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <div className="flex gap-2 pt-4">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Add Transaction
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}