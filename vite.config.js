import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Site is served from the domain root: https://www.lionettas.mx/
export default defineConfig({
  base: '/',
  plugins: [react()],
})