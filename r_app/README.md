# PaisaPod - India-First Personal Budgeting App

A modern, shame-free budgeting app designed specifically for Indian users with paycheck-based planning and intelligent money management.

## 🚀 Features

### Core MVP Features
- **📦 Pods**: 10-15 day budget cycles perfect for paycheck-based planning
- **💰 Safe-to-Spend**: Real-time calculation of available spending money
- **⚡ Quick Add**: Lightning-fast expense logging
- **⚖️ Rebalance**: Intelligent budget rebalancing across categories
- **📄 Bills**: Track recurring bills and never miss payments
- **📝 Daily Check-in**: Gentle daily budget review and reflection
- **📊 Export**: Export your financial data anytime

### India-First Features
- **₹ INR Currency**: Native Indian Rupee formatting and calculations
- **📱 UPI Parsing**: On-device UPI transaction detection and categorization
- **💬 SMS Parsing**: Local SMS parsing for automatic transaction logging
- **💵 Cash Wallet**: Track physical cash expenses alongside digital payments
- **🔄 Offline-First**: Local data storage with sync capabilities

## 🎨 Design Principles

- **Calm**: Shame-free, non-judgmental interface that encourages healthy financial habits
- **Fast**: Quick expense logging and intuitive navigation
- **Intuitive**: Clear financial insights without overwhelming complexity

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Headless UI
- **State Management**: React Context + useReducer
- **Routing**: React Router v6
- **Build Tool**: Create React App (will migrate to Next.js)

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd r_app
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📱 Usage

1. **Create your first Pod**: Set up a 10-15 day budget cycle
2. **Add expenses**: Use Quick Add for fast expense logging
3. **Monitor spending**: Check your Safe-to-Spend amount anytime
4. **Track bills**: Add recurring bills and get reminders
5. **Daily check-ins**: Reflect on your spending habits

## 🔧 Development

### Available Scripts

- `npm start` - Start development server
- `npm test` - Run tests
- `npm run build` - Build for production
- `npm run eject` - Eject from Create React App (not recommended)

### Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── Dashboard.tsx   # Main dashboard
│   ├── QuickAdd.tsx    # Expense logging
│   └── ...
├── contexts/           # React contexts
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── App.tsx            # Main app component
```

## 🧪 Testing

Run the test suite:
```bash
npm test
```

## 🚀 Deployment

Build the app for production:
```bash
npm run build
```

The build folder will contain the optimized production build.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

Built with ❤️ for the Indian community, focusing on local financial habits and payment methods.
