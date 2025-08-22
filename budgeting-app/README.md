# BudgetBuddy - India-First Personal Budgeting App

A modern, India-focused personal budgeting application built with Next.js, TypeScript, and Tailwind CSS. BudgetBuddy helps you manage your finances with paycheck-based planning, 10-15 day pods, Safe-to-Spend calculations, and intelligent rebalancing.

## 🌟 Features

### Core Budgeting
- **Safe-to-Spend**: Real-time calculation of available spending money
- **Budget Pods**: 10-15 day budget cycles for better cash flow management
- **Quick Add**: Fast transaction logging with smart defaults
- **Intelligent Rebalancing**: Automatic budget adjustments based on spending patterns

### India-Specific Features
- **INR Support**: Native Indian Rupee formatting and calculations
- **UPI Integration**: SMS parsing for automatic transaction detection
- **Cash Wallet**: Track cash transactions alongside digital payments
- **Offline-First**: Works without internet connection

### User Experience
- **Calm, Shame-Free UX**: Encouraging interface that promotes financial wellness
- **Mobile-First Design**: Optimized for mobile devices
- **Fast Logging**: Quick transaction entry with minimal friction
- **Visual Progress**: Clear progress indicators and spending insights

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd budgeting-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run type-check` - Run TypeScript type checking

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **State Management**: React hooks (useState, useEffect)
- **Testing**: Vitest, React Testing Library
- **Code Quality**: ESLint, Prettier

### Project Structure
```
src/
├── app/                    # Next.js app router pages
├── components/             # React components
│   ├── ui/                # Reusable UI components
│   ├── dashboard/         # Dashboard-specific components
│   └── transactions/      # Transaction-related components
├── lib/                   # Utility functions
├── types/                 # TypeScript type definitions
└── docs/                  # Documentation
```

### Key Components

#### SafeToSpendCard
Displays real-time safe-to-spend amount with visual indicators:
- Green: > ₹1000 available
- Yellow: ₹500-1000 available  
- Red: < ₹500 available

#### PodCard
Shows budget pod progress with:
- Visual progress bars
- Category breakdowns
- Remaining days indicator
- Status tracking

#### QuickAddTransaction
Streamlined transaction entry with:
- Type toggle (income/expense)
- Quick amount buttons
- Category selection
- Payment method selection

## 💡 Core Concepts

### Budget Pods
Instead of monthly budgets, BudgetBuddy uses 10-15 day "pods" for:
- More manageable planning periods
- Better cash flow management
- Reduced decision fatigue
- Easier goal achievement

### Safe-to-Spend
Real-time calculation showing available spending money:
```
Safe to Spend = Income - Expenses - Savings - Bills
```

### India-First Design
- INR currency formatting with Indian number system
- UPI/SMS parsing for automatic transaction detection
- Cash wallet integration
- Local-first architecture for offline support

## 🔧 Development

### Adding New Features

1. **Create TypeScript interfaces** in `src/types/`
2. **Build UI components** in `src/components/`
3. **Add utility functions** in `src/lib/`
4. **Update documentation** in `docs/`

### Code Style
- Use TypeScript for all new code
- Follow ESLint and Prettier configurations
- Write meaningful component and function names
- Add JSDoc comments for complex functions

### Testing
- Write unit tests for utility functions
- Test React components with React Testing Library
- Ensure good test coverage for critical paths

## 📱 Mobile Support

The app is designed mobile-first with:
- Responsive grid layouts
- Touch-friendly button sizes
- Simplified navigation
- PWA capabilities (planned)

## 🔮 Roadmap

### Phase 1: MVP (Current)
- [x] Core dashboard with Safe-to-Spend
- [x] Budget pods with progress tracking
- [x] Quick transaction entry
- [x] Basic UPI SMS parsing
- [ ] Backend API with data persistence
- [ ] User authentication

### Phase 2: Enhanced Features
- [ ] Bill tracking and reminders
- [ ] Daily check-in system
- [ ] Advanced analytics
- [ ] Export functionality
- [ ] Offline-first data sync

### Phase 3: Advanced Features
- [ ] AI-powered insights
- [ ] Family budget sharing
- [ ] Investment tracking
- [ ] Mobile app (React Native)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide React](https://lucide.dev/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

For support, email support@budgetbuddy.app or create an issue in this repository.

---

**BudgetBuddy** - Making personal finance simple and stress-free for India! 🇮🇳
