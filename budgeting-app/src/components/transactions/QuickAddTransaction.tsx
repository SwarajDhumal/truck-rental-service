"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { Transaction } from "@/types/budget"
import { Plus, Minus, DollarSign } from "lucide-react"

interface QuickAddTransactionProps {
  onAddTransaction: (transaction: Omit<Transaction, "id" | "createdAt" | "updatedAt">) => void
  className?: string
}

const QUICK_CATEGORIES = [
  { name: "Food", icon: "🍕", color: "bg-red-100 text-red-700" },
  { name: "Transport", icon: "🚗", color: "bg-blue-100 text-blue-700" },
  { name: "Shopping", icon: "🛍️", color: "bg-purple-100 text-purple-700" },
  { name: "Bills", icon: "📄", color: "bg-orange-100 text-orange-700" },
  { name: "Entertainment", icon: "🎬", color: "bg-green-100 text-green-700" },
  { name: "Health", icon: "💊", color: "bg-pink-100 text-pink-700" },
]

const QUICK_PAYMENT_METHODS = [
  { name: "UPI", icon: "📱", color: "bg-green-100 text-green-700" },
  { name: "Cash", icon: "💵", color: "bg-yellow-100 text-yellow-700" },
  { name: "Card", icon: "💳", color: "bg-blue-100 text-blue-700" },
]

export function QuickAddTransaction({ onAddTransaction, className }: QuickAddTransactionProps) {
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [type, setType] = useState<"income" | "expense">("expense")
  const [category, setCategory] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<Transaction["paymentMethod"]>("upi")


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!amount || !description) return

    const transaction: Omit<Transaction, "id" | "createdAt" | "updatedAt"> = {
      amount: parseFloat(amount),
      description,
      category: category || "Other",
      type,
      date: new Date(),
      paymentMethod,
      tags: [],
    }

    onAddTransaction(transaction)
    
    // Reset form
    setAmount("")
    setDescription("")
    setCategory("")
  }

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString())
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Quick Add Transaction</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type Toggle */}
          <div className="flex gap-2">
            <Button
              type="button"
              variant={type === "expense" ? "default" : "outline"}
              onClick={() => setType("expense")}
              className="flex-1"
            >
              <Minus className="h-4 w-4 mr-2" />
              Expense
            </Button>
            <Button
              type="button"
              variant={type === "income" ? "default" : "outline"}
              onClick={() => setType("income")}
              className="flex-1"
            >
              <Plus className="h-4 w-4 mr-2" />
              Income
            </Button>
          </div>

          {/* Amount Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Amount (₹)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="number"
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-10"
                step="0.01"
                min="0"
              />
            </div>
            
            {/* Quick Amount Buttons */}
            <div className="grid grid-cols-3 gap-2">
              {[100, 200, 500, 1000, 2000, 5000].map((value) => (
                <Button
                  key={value}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAmount(value)}
                  className="text-xs"
                >
                  ₹{value}
                </Button>
              ))}
            </div>
          </div>

          {/* Description Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Input
              placeholder="What was this for?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Quick Categories */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {QUICK_CATEGORIES.map((cat) => (
                <Button
                  key={cat.name}
                  type="button"
                  variant={category === cat.name ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCategory(cat.name)}
                  className="text-xs"
                >
                  <span className="mr-1">{cat.icon}</span>
                  {cat.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Payment Method</label>
            <div className="grid grid-cols-3 gap-2">
              {QUICK_PAYMENT_METHODS.map((method) => (
                <Button
                  key={method.name}
                  type="button"
                  variant={paymentMethod === method.name.toLowerCase().replace(" ", "_") ? "default" : "outline"}
                  size="sm"
                  onClick={() => setPaymentMethod(method.name.toLowerCase().replace(" ", "_") as Transaction["paymentMethod"])}
                  className="text-xs"
                >
                  <span className="mr-1">{method.icon}</span>
                  {method.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full" disabled={!amount || !description}>
            <Plus className="h-4 w-4 mr-2" />
            Add {type === "income" ? "Income" : "Expense"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}