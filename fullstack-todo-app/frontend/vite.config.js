/**
 * ============================================================
 * vite.config.js — Vite Build Tool Configuration
 * ============================================================
 *
 * WHAT: Configures how Vite builds and serves the React frontend.
 *
 * WHY:  Vite needs to know we're using React and how to handle
 *       dev server settings (port, proxy to backend API).
 *
 * HOW:  export default defineConfig({ plugins, server })
 *       npm run dev reads this file automatically.
 *
 * CONNECTS TO:
 *   - package.json       → "dev": "vite" uses this config
 *   - index.html         → Vite entry point
 *   - src/main.jsx       → React app bootstrap
 *   - backend server.js  → API proxy forwards /api to port 5000
 * ============================================================
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Enable React JSX, Fast Refresh (instant updates while coding)
  plugins: [react()],

  server: {
    // Port for frontend dev server (backend uses 5000)
    port: 5173,

    // Open browser automatically when you run npm run dev
    open: true,

    /**
     * Proxy API requests to Express backend during development.
     * Frontend calls /api/users/login → Vite forwards to http://localhost:5000/api/users/login
     * Avoids CORS issues and keeps axios baseURL simple.
     */

    proxy :{
      '/api':{
        target:'http://localhost:5000',
        changeOrigin:true,
      }
    }


    // proxy: {
    //   '/api': {
    //     target: 'http://localhost:5000',
    //     changeOrigin: true,
    //   },
    // },
  },

  build: {
    // Output folder for production build (npm run build)
    outDir: 'dist',
  },
});
