import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' supaya hasil build bisa ditaruh di sub-folder website pribadi
export default defineConfig({ plugins: [react()], base: './' })
