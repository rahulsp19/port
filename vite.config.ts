import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({ server: { allowedHosts: ['avoiding-biological-meters-puts.trycloudflare.com'] }, plugins: [react(), tailwindcss()] })
