/**
 * ============================================================
 * main.jsx — React Application Entry Point
 * ============================================================
 *
 * WHAT: Bootstraps the React application into the DOM.
 *
 * WHY:  This file tells Vite where to render the App
 *       and loads the top-level App component.
 *
 * HOW:  - Imports React and ReactDOM
 *       - Imports the App root component
 *       - Renders App into #root element in index.html
 *
 * CONNECTS TO:
 *   - App.jsx           → Root React component
 *   - public/index.html → DOM element where app is mounted
 * ============================================================
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
