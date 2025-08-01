#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

console.log('Building browser extension...');

// Ensure dist directory exists
if (!fs.existsSync('dist')) {
    fs.mkdirSync('dist');
}

// Copy extension files to dist
const extensionFiles = [
    'public/manifest.json',
    'public/popup.html',
    'public/background.js'
];

extensionFiles.forEach(file => {
    const dest = path.join('dist', path.basename(file));
    if (fs.existsSync(file)) {
        fs.copyFileSync(file, dest);
        console.log(`Copied ${file} -> ${dest}`);
    }
});

// Copy icons directory
const iconsDir = 'public/icons';
const distIconsDir = 'dist/icons';

if (fs.existsSync(iconsDir)) {
    if (!fs.existsSync(distIconsDir)) {
        fs.mkdirSync(distIconsDir);
    }

    const iconFiles = fs.readdirSync(iconsDir);
    iconFiles.forEach(file => {
        fs.copyFileSync(
            path.join(iconsDir, file),
            path.join(distIconsDir, file)
        );
    });
    console.log('Copied icons directory');
}

// Create popup.js that loads the main app
const popupJs = `
// Extension popup entry point
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './src/App.js';
import './src/index.css';

// Set API base URL for extension
window.API_BASE_URL = 'http://localhost:8081';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
`;

fs.writeFileSync('dist/popup.js', popupJs);
console.log('Created popup.js entry point');

console.log('Extension build complete! Files are in the dist/ directory.');
console.log('\nTo install:');
console.log('1. Open Chrome/Edge and go to chrome://extensions/');
console.log('2. Enable "Developer mode"');
console.log('3. Click "Load unpacked" and select the dist/ folder');