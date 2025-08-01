// Background script for SecureFinance extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('SecureFinance extension installed');
  
  // Set up notification badge for fraud alerts
  chrome.action.setBadgeBackgroundColor({ color: '#ef4444' });
  
  // Check for fraud alerts periodically (in real app, this would use webhooks)
  setInterval(checkForAlerts, 30000); // Every 30 seconds
});

// Simulate checking for fraud alerts
function checkForAlerts() {
  // In a real extension, this would connect to your financial API
  // For demo purposes, we'll simulate having an alert
  const hasAlert = Math.random() > 0.8; // 20% chance of alert
  
  if (hasAlert) {
    chrome.action.setBadgeText({ text: '!' });
    
    // Show notification
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon-48.png',
      title: 'SecureFinance Alert',
      message: 'Suspicious transaction detected. Click to review.'
    });
  } else {
    chrome.action.setBadgeText({ text: '' });
  }
}

// Handle notification clicks
chrome.notifications.onClicked.addListener(() => {
  chrome.action.openPopup();
});

// Message passing between popup and background
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'blockCard') {
    // In real app, this would make API call to block card
    console.log('Blocking card:', request.cardId);
    sendResponse({ success: true });
  }
  
  if (request.action === 'markSafe') {
    // In real app, this would make API call to mark transaction safe
    console.log('Marking transaction safe:', request.transactionId);
    sendResponse({ success: true });
  }
});