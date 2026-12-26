import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { emailServerPlugin } from './server/vite-email-plugin.js'

// GitHub Pages serves this app from https://benauf7.github.io/egyptian-math-library/,
// so the build needs that prefix there. Local dev and Vercel stay at the root.
const base = process.env.GITHUB_ACTIONS ? '/egyptian-math-library/' : '/'

// https://vitejs.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),
    emailServerPlugin()
  ],
  server: {
    port: 3000,
    open: false
  }
})
