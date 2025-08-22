"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatCurrency, calculatePercentage, getDaysRemaining } from "@/lib/utils"
import { RefreshCw, Calendar, Target } from "lucide-react"

interface Pod {
  id: string
  name: string
  startDate: Date
  endDate: Date
  allocatedAmount: number
  spentAmount: number
  currency: string
}

interface PodOverviewProps {
  pod: Pod
}

export function PodOverview({ pod }: PodOverviewProps) {
  const daysRemaining = getDaysRemaining(pod.endDate)
  const spendingPercentage = calculatePercentage(pod.spentAmount, pod.allocatedAmount)
  const remainingAmount = pod.allocatedAmount - pod.spentAmount

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return "bg-red-500"
    if (percentage >= 75) return "bg-yellow-500"
    return "bg-green-500"
  }

  const handleRebalance = () => {
    // TODO: Implement rebalancing logic
    console.log("Rebalancing pod:", pod.id)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              {pod.name}
            </CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1">
              <Calendar className="h-4 w-4" />
              {pod.startDate.toLocaleDateString()} - {pod.endDate.toLocaleDateString()}
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                {daysRemaining} days left
              </span>
            </CardDescription>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleRebalance}
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Rebalance
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Spending Progress</span>
            <span className="font-medium">{spendingPercentage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-300 ${getProgressColor(spendingPercentage)}`}
              style={{ width: `${Math.min(spendingPercentage, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-600">
            <span>Spent: {formatCurrency(pod.spentAmount)}</span>
            <span>Budget: {formatCurrency(pod.allocatedAmount)}</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(remainingAmount)}
            </div>
            <div className="text-xs text-gray-600">Remaining</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {formatCurrency(remainingAmount / Math.max(daysRemaining, 1))}
            </div>
            <div className="text-xs text-gray-600">Per Day</div>
          </div>
        </div>

        {/* Status Message */}
        <div className="text-center p-3 rounded-lg bg-gray-50">
          {spendingPercentage >= 90 ? (
            <p className="text-red-600 text-sm font-medium">
              ⚠️ You're close to your budget limit. Consider rebalancing.
            </p>
          ) : spendingPercentage >= 75 ? (
            <p className="text-yellow-600 text-sm font-medium">
              📊 You're on track, but keep an eye on your spending.
            </p>
          ) : (
            <p className="text-green-600 text-sm font-medium">
              ✅ Great job! You're well within your budget.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}