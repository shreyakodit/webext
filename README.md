# SecureFinance Browser Extension

A React-based browser extension for personal finance management and security monitoring.

## Features

- 🚨 Real-time fraud alerts with instant card blocking
- 💳 Credit card management and monitoring
- 📊 Spending analytics and budget tracking
- 🔔 Bill payment notifications
- 📈 Monthly financial metrics dashboard

## Local Development Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone and Install Dependencies**
```bash
npm install
```

2. **Start Development Server**
```bash
npm run dev
```

The application will be available at `http://localhost:8081`

### Project Structure
```
├── client/          # React frontend
├── server/          # Express.js backend
├── shared/          # Shared types and schemas
└── dist/           # Built extension files
```

## Browser Extension Installation

### For Development Testing

1. **Build the Extension**
```bash
npm run build
```

2. **Load in Chrome/Edge**
   - Open `chrome://extensions/` (or `edge://extensions/`)
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `dist` folder from this project

3. **Load in Firefox**
   - Open `about:debugging`
   - Click "This Firefox"
   - Click "Load Temporary Add-on"
   - Select `manifest.json` from the `dist` folder

### Extension Usage

Once installed, the extension will:
- Show a popup when clicking the extension icon
- Display real-time financial data
- Allow instant actions on fraud alerts
- Provide quick access to spending analytics

## API Endpoints

- `GET /api/dashboard` - Main dashboard data
- `POST /api/cards/:id/block` - Block a credit card
- `POST /api/transactions/:id/mark-safe` - Mark transaction as safe
- `POST /api/refresh` - Refresh financial data

## Demo Data

The extension includes demo data with:
- Sample credit cards with balances
- Fraud alert requiring action
- Monthly spending breakdown
- Bill payment reminders

## Customization

Edit `server/storage.ts` to modify demo data or connect to real financial APIs.