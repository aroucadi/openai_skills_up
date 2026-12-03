import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/openai_skills_up/',
  server: {
    port: 5173,
    open: false
  }
});
