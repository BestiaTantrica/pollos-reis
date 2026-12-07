import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: true, // Listen on all network interfaces (192.168.0.x) for phones on same Wi-Fi
    port: 3000
  }
})

