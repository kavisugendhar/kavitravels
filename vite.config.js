import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Later: Express backend (port 5000) ku /api calls proxy aagum
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});
