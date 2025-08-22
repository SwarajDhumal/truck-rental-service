"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Pod } from "@/types/budget"
import { Calendar, Target } from "lucide-react"

interface PodCardProps {
  pod: Pod
  className?: string
}

export function PodCard({ pod, className }: PodCardProps) {
  const progress = (pod.spent / pod.budget) * 100
  const remaining = pod.budget - pod.spent
  const daysLeft = Math.ceil((pod.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
  
  const getStatusColor = () => {
    if (progress >= 100) return "text-red-600"
    if (progress >= 80) return "text-yellow-600"
    return "text-green-600"
  }

  const getProgressBarColor = () => {
    if (progress >= 100) return "bg-red-500"
    if (progress >= 80) return "bg-yellow-500"
    return "bg-green-500"
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{pod.name}</CardTitle>
          <span className={`text-sm font-medium ${getStatusColor()}`}>
            {pod.status}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{progress.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${getProgressBarColor()}`}
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
          </div>

          {/* Amounts */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(pod.budget)}
              </div>
              <p className="text-xs text-muted-foreground">Budget</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {formatCurrency(pod.spent)}
              </div>
              <p className="text-xs text-muted-foreground">Spent</p>
            </div>
          </div>

          {/* Remaining and Days Left */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-lg font-semibold text-blue-600">
                {formatCurrency(remaining)}
              </div>
              <p className="text-xs text-muted-foreground">Remaining</p>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-purple-600">
                {daysLeft}
              </div>
              <p className="text-xs text-muted-foreground">Days Left</p>
            </div>
          </div>

          {/* Date Range */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              {formatDate(pod.startDate)} - {formatDate(pod.endDate)}
            </span>
          </div>

          {/* Categories Summary */}
          {pod.categories.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Target className="h-4 w-4" />
                Categories
              </div>
              <div className="grid grid-cols-2 gap-2">
                {pod.categories.slice(0, 4).map((category) => (
                  <div key={category.id} className="flex items-center gap-2 text-xs">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="truncate">{category.name}</span>
                    <span className="text-muted-foreground">
                      {formatCurrency(category.spent)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm" className="flex-1">
              View Details
            </Button>
            <Button size="sm" className="flex-1">
              Add Transaction
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}