# SecureFinance Extension - Complete Setup Guide

## 🚀 Quick Start - Run Locally

### Step 1: Start the Server
```bash
npm run dev
```
✅ App available at `http://localhost:5000`

## 📱 Install as Browser Extension

### Step 2: Build Extension Files  
```bash
npm run build
node build-extension.js
```
✅ Extension files created in `dist/` folder

### Step 3: Install in Chrome/Edge (Recommended)

1. **Open Extensions Page**
   - Type `chrome://extensions/` in address bar and press Enter

2. **Enable Developer Mode**  
   - Toggle "Developer mode" ON (top right)

3. **Install Extension**
   - Click "Load unpacked" button
   - Select the `dist/` folder from your project
   - ✅ SecureFinance extension is now installed!

4. **Access Extension**
   - Click the extension icon in toolbar (puzzle piece → SecureFinance)
   - Pin it for easy access

### Alternative: Firefox Installation

1. Go to `about:debugging` → "This Firefox"
2. Click "Load Temporary Add-on"
3. Select `dist/manifest.json`

## Using the Extension

### First Use
1. Make sure your development server is running (`npm run dev`)
2. Click the SecureFinance icon in your browser toolbar
3. The extension popup will show:
   - Fraud alerts requiring action
   - Monthly spending overview
   - Credit card management
   - Quick action buttons

### Key Features
- **Fraud Alerts**: Click "Block Card" or "Mark Safe" on suspicious transactions
- **Card Management**: View balances and utilization for all cards
- **Spending Analytics**: See top categories and monthly metrics
- **Auto-Refresh**: Data updates every 30 seconds automatically

## Troubleshooting

### Extension Not Loading
- Ensure the development server is running on `http://localhost:5000`
- Check browser console for errors
- Reload the extension in browser settings

### API Errors
- Verify the server is accessible at `http://localhost:5000/api/dashboard`
- Check CORS settings if accessing from different domains

### Build Issues
- Make sure all files exist in `dist/` folder after running build
- Check that `manifest.json` is properly formatted

## Development Notes

- The extension connects to your local development server
- Demo data is included for testing purposes
- In production, replace the local API with your actual financial service endpoints
- The extension includes background scripts for notifications and periodic updates