import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = "INR"): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date)
}

export function calculateSafeToSpend(
  income: number,
  expenses: number,
  savings: number,
  bills: number
): number {
  return Math.max(0, income - expenses - savings - bills)
}

export function parseUPITransaction(sms: string): {
  amount: number
  merchant: string
  type: "credit" | "debit"
  timestamp: Date
} | null {
  // Basic UPI SMS parsing patterns
  const patterns = [
    // Credit pattern: "Rs.1000.00 credited to A/c XX1234 on 01-01-2024 10:00 AM by UPI/1234567890/John Doe"
    /Rs\.(\d+(?:\.\d{2})?) credited to A\/c .*? on (\d{2}-\d{2}-\d{4} \d{2}:\d{2} [AP]M) by UPI\/\d+\/(.+)/i,
    // Debit pattern: "Rs.500.00 debited from A/c XX1234 on 01-01-2024 10:00 AM by UPI/1234567890/John Doe"
    /Rs\.(\d+(?:\.\d{2})?) debited from A\/c .*? on (\d{2}-\d{2}-\d{4} \d{2}:\d{2} [AP]M) by UPI\/\d+\/(.+)/i,
  ]

  for (const pattern of patterns) {
    const match = sms.match(pattern)
    if (match) {
      const amount = parseFloat(match[1])
      const timestamp = new Date(match[2].replace(/(\d{2})-(\d{2})-(\d{4})/, "$3-$2-$1"))
      const merchant = match[3]
      const type = pattern.source.includes("credited") ? "credit" : "debit"
      
      return { amount, merchant, type, timestamp }
    }
  }

  return null
}