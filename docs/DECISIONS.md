# Budgeting App - Decision Log

## 2024-01-XX - Initial Setup

### Tech Stack Decisions
- **Frontend**: Next.js 14 with App Router + TypeScript + Tailwind CSS + shadcn/ui
  - Rationale: Modern, performant, great DX, excellent TypeScript support
  - App Router provides better performance and simpler routing
- **Backend**: tRPC + Prisma + PostgreSQL
  - Rationale: Type-safe API, excellent developer experience, robust ORM
- **Styling**: Tailwind CSS + shadcn/ui
  - Rationale: Utility-first, consistent design system, accessible components
- **Database**: PostgreSQL
  - Rationale: ACID compliance, JSON support for flexible data, excellent performance

### Architecture Decisions
- **Local-first approach**: Data stored locally with optional cloud sync
  - Rationale: Works offline, respects privacy, faster performance
- **Pod-based budgeting**: 10-15 day budget cycles
  - Rationale: Shorter cycles reduce cognitive load, more frequent check-ins
- **Safe-to-Spend calculation**: Real-time remaining budget
  - Rationale: Clear visibility into spending capacity

### India-Specific Features
- **Currency**: INR (Indian Rupee) as primary currency
- **Payment methods**: UPI, cash wallet, traditional banking
- **SMS parsing**: On-device parsing for transaction detection
- **Offline-first**: Works without internet connection

## 2024-01-XX - Phase 1 Implementation

### UI/UX Decisions
- **Mobile-first design**: Responsive layout optimized for mobile devices
  - Rationale: Most users access budgeting apps on mobile
- **Calm, shame-free interface**: Non-judgmental color scheme and messaging
  - Rationale: Reduces financial anxiety, encourages consistent use
- **Quick Add functionality**: Fast transaction entry with smart defaults
  - Rationale: Reduces friction, encourages regular logging

### Component Architecture
- **Reusable UI components**: Using shadcn/ui patterns for consistency
  - Rationale: Maintainable, accessible, consistent design system
- **Type-safe props**: Full TypeScript coverage for all components
  - Rationale: Prevents runtime errors, better developer experience
- **Modular structure**: Separate components for different features
  - Rationale: Easier testing, maintenance, and feature development

### Data Model Decisions
- **Comprehensive schema**: User, Budget, Pod, Transaction, Category, SafeToSpend, Bill models
  - Rationale: Supports all planned features with proper relationships
- **Decimal precision**: Using Decimal(10,2) for monetary values
  - Rationale: Prevents floating-point precision issues with currency
- **JSON metadata**: Flexible metadata field for UPI/SMS parsing data
  - Rationale: Allows for extensible transaction data without schema changes

### Currency & Localization
- **INR formatting**: Using Intl.NumberFormat with en-IN locale
  - Rationale: Proper Indian currency formatting (₹ symbol, comma separators)
- **Date formatting**: Indian date format (DD/MM/YYYY)
  - Rationale: Familiar format for Indian users

### Payment Method Support
- **India-specific methods**: UPI, Cash, Card, Bank Transfer, Digital Wallet
  - Rationale: Covers all major payment methods used in India
- **Icon-based selection**: Visual payment method selection
  - Rationale: Faster recognition and selection

### Progress Visualization
- **Color-coded progress**: Green/Yellow/Red based on spending percentage
  - Rationale: Quick visual feedback on budget status
- **Status messages**: Encouraging, non-judgmental feedback
  - Rationale: Motivates users without creating anxiety

## Next Steps
- Set up Prisma schema with core models ✅
- Create basic UI components ✅
- Implement authentication (local-first)
- Build pod management system ✅
- Add database integration
- Implement local storage
- Add transaction management