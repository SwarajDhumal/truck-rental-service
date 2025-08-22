# Budget Buddy - India-First Personal Budgeting App

A modern, India-focused personal budgeting application built with Next.js, TypeScript, and Tailwind CSS. Designed for paycheck-based planning with 10-15 day pods, Safe-to-Spend calculations, and intelligent rebalancing.

## 🚀 Features

### Core Features
- **Pod-based Budgeting**: 10-15 day budget cycles for better financial control
- **Safe-to-Spend**: Real-time calculation of available spending money
- **Quick Add Transactions**: Fast logging with India-specific payment methods
- **Intelligent Rebalancing**: Smart budget adjustments based on spending patterns
- **Offline-First**: Works without internet connection, data stored locally

### India-Specific Features
- **INR Currency**: Native Indian Rupee support with proper formatting
- **UPI Integration**: Support for UPI transactions and parsing
- **SMS Parsing**: On-device SMS parsing for automatic transaction detection
- **Cash Wallet**: Track cash expenses alongside digital payments
- **Local Payment Methods**: UPI, Cards, Bank Transfer, Digital Wallets

### User Experience
- **Calm, Shame-Free UX**: Non-judgmental interface focused on empowerment
- **Fast Logging**: Quick transaction entry with smart defaults
- **Visual Progress**: Clear spending progress and budget visualization
- **Mobile-First**: Responsive design optimized for mobile devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS + shadcn/ui
- **Backend**: tRPC + Prisma + PostgreSQL
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **State Management**: React hooks + local storage

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd budgeting-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update the `.env.local` file with your database credentials:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/budgeting_app"
   NEXTAUTH_SECRET="your-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # React components
│   ├── ui/             # Reusable UI components (shadcn/ui)
│   ├── Dashboard.tsx   # Main dashboard component
│   ├── PodOverview.tsx # Pod management component
│   └── QuickAddTransaction.tsx # Transaction input
├── lib/                # Utility functions and configurations
├── types/              # TypeScript type definitions
├── hooks/              # Custom React hooks
└── utils/              # Helper functions
```

## 🎯 Core Concepts

### Pods
Pods are 10-15 day budget cycles that help break down monthly budgets into manageable chunks. This approach:
- Reduces cognitive load
- Provides more frequent check-ins
- Makes budgeting feel less overwhelming
- Allows for better course correction

### Safe-to-Spend
Safe-to-Spend is the amount of money you can safely spend without going over your budget. It's calculated as:
```
Safe-to-Spend = Pod Budget - Spent Amount - Reserved for Bills
```

### Rebalancing
Intelligent rebalancing automatically adjusts your budget based on:
- Current spending patterns
- Days remaining in the pod
- Upcoming bills and expenses
- Historical data

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Database Management

- `npx prisma studio` - Open Prisma Studio for database management
- `npx prisma migrate dev` - Create and apply new migrations
- `npx prisma db push` - Push schema changes to database

## 📱 Mobile Support

The app is designed to work seamlessly on mobile devices with:
- Touch-friendly interfaces
- Responsive design
- Offline functionality
- Fast loading times

## 🔒 Privacy & Security

- **Local-First**: Data stored locally by default
- **Offline Support**: Works without internet connection
- **No Data Mining**: Your financial data stays private
- **Optional Sync**: Cloud sync available but not required

## 🚧 Roadmap

### Phase 1: Foundation ✅
- [x] Next.js + TypeScript setup
- [x] Basic UI components
- [x] Pod management system
- [x] Safe-to-Spend calculation
- [x] Quick Add transactions

### Phase 2: Core Features
- [ ] Transaction history and filtering
- [ ] Category management
- [ ] Budget templates
- [ ] Export functionality
- [ ] Basic analytics

### Phase 3: India-Specific Features
- [ ] UPI transaction parsing
- [ ] SMS parsing (on-device)
- [ ] Bill reminders
- [ ] Cash wallet integration
- [ ] Multi-device sync

### Phase 4: Advanced Features
- [ ] Spending insights
- [ ] Budget recommendations
- [ ] Goal tracking
- [ ] Investment tracking
- [ ] Tax planning

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

---

**Budget Buddy** - Your personal finance companion for a stress-free financial life. 💰✨