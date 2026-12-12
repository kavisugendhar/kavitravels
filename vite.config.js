import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

<<<<<<< HEAD
// Later: Express backend (port 5000) ku /api calls proxy aagum
=======
// Later: /api calls will be proxied to the Express backend (port 5000)
>>>>>>> e80cfb2 (Frontend is Updated)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});
