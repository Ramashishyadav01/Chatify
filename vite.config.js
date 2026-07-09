import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { Server } from 'lucide-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    global: "globalThis",
  },
  server: {
    open: true
  }
})
