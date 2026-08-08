import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Proxy /api to the backend so dev and prod are both same-origin.
    // Without this the browser blocks the request (the backend sets no CORS
    // headers), and same-origin also keeps the jwt cookie behaving identically
    // in dev and production.
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
