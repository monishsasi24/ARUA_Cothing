import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  // IMPORTANT for GitHub Pages:
  // Replace 'Arua_clothing' with your actual GitHub repo name if different
  base: '/ARUA_Clothing/',

  server: {
    host: '0.0.0.0', // Allow access from all network interfaces
    port: 5173, // Default Vite port
    strictPort: false, // Allow using other ports if 5173 is taken
  },
})
