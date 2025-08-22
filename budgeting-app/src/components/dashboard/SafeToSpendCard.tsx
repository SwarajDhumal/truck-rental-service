"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"
import { SafeToSpend } from "@/types/budget"
import { TrendingUp, TrendingDown, AlertCircle } from "lucide-react"

interface SafeToSpendCardProps {
  safeToSpend: SafeToSpend
  className?: string
}

export function SafeToSpendCard({ safeToSpend, className }: SafeToSpendCardProps) {
  const { amount, breakdown } = safeToSpend
  const isLow = amount < 1000 // Less than ₹1000
  const isVeryLow = amount < 500 // Less than ₹500

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          Safe to Spend
          {isVeryLow && <AlertCircle className="h-5 w-5 text-red-500" />}
          {isLow && !isVeryLow && <AlertCircle className="h-5 w-5 text-yellow-500" />}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-center">
            <div className={`text-3xl font-bold ${
              isVeryLow ? 'text-red-600' : 
              isLow ? 'text-yellow-600' : 
              'text-green-600'
            }`}>
              {formatCurrency(amount)}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Available for spending
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Income</span>
              <span className="flex items-center gap-1 text-green-600">
                <TrendingUp className="h-3 w-3" />
                {formatCurrency(breakdown.income)}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Expenses</span>
              <span className="flex items-center gap-1 text-red-600">
                <TrendingDown className="h-3 w-3" />
                {formatCurrency(breakdown.expenses)}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Savings</span>
              <span className="text-blue-600">
                {formatCurrency(breakdown.savings)}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Bills</span>
              <span className="text-orange-600">
                {formatCurrency(breakdown.bills)}
              </span>
            </div>
          </div>

          {isLow && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
              <p className="text-sm text-yellow-800">
                {isVeryLow 
                  ? "Your safe-to-spend amount is very low. Consider reviewing your expenses."
                  : "Your safe-to-spend amount is getting low. Plan your spending carefully."
                }
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}