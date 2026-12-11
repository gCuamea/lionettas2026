import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project site: https://<user>.github.io/lionettas2026/
// If the site moves to a custom domain, change base to '/'.
export default defineConfig({
  base: '/lionettas2026/',
  plugins: [react()],
})