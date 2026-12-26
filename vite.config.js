import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Sandbox preview hostnames change per session, so allow the whole
    // v0 preview domain instead of pinning a single host.
    allowedHosts: ['.vercel.run', '.v0.build'],
  },
})
