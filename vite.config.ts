import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
  },
  resolve: {
    alias: {
      '@repo/dashcraft': path.resolve('./src/lib/dashcraft'),
      '@repo/ui': path.resolve('./src/lib/ui.tsx'),
    },
  },
})
