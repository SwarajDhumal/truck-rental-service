import { describe, it, expect } from 'vitest'
import { formatCurrency, calculateSafeToSpend, parseUPITransaction } from './utils'

describe('formatCurrency', () => {
  it('formats INR currency correctly', () => {
    expect(formatCurrency(1000)).toBe('₹1,000')
    expect(formatCurrency(150000)).toBe('₹1,50,000')
    expect(formatCurrency(0)).toBe('₹0')
  })

  it('handles decimal values', () => {
    expect(formatCurrency(1000.50)).toBe('₹1,001')
    expect(formatCurrency(999.99)).toBe('₹1,000')
  })
})

describe('calculateSafeToSpend', () => {
  it('calculates safe to spend correctly', () => {
    expect(calculateSafeToSpend(50000, 30000, 10000, 5000)).toBe(5000)
    expect(calculateSafeToSpend(30000, 35000, 5000, 2000)).toBe(0)
    expect(calculateSafeToSpend(10000, 5000, 2000, 1000)).toBe(2000)
  })
})

describe('parseUPITransaction', () => {
  it('parses UPI credit SMS correctly', () => {
    const sms = "Rs.1000.00 credited to A/c XX1234 on 01-01-2024 10:00 AM by UPI/1234567890/John Doe"
    const result = parseUPITransaction(sms)
    
    expect(result).toEqual({
      amount: 1000,
      merchant: "John Doe",
      type: "credit",
      timestamp: new Date("2024-01-01T10:00:00")
    })
  })

  it('parses UPI debit SMS correctly', () => {
    const sms = "Rs.500.00 debited from A/c XX1234 on 15-01-2024 02:30 PM by UPI/9876543210/Amazon"
    const result = parseUPITransaction(sms)
    
    expect(result).toEqual({
      amount: 500,
      merchant: "Amazon",
      type: "debit",
      timestamp: new Date("2024-01-15T14:30:00")
    })
  })

  it('returns null for invalid SMS format', () => {
    const sms = "Invalid SMS format"
    const result = parseUPITransaction(sms)
    
    expect(result).toBeNull()
  })
})