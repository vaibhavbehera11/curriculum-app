import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The app calls /api; this forwards it to the server. Change 4000 if you change PORT.
const proxy = { '/api': 'http://localhost:4000' }

export default defineConfig({ plugins: [react()], server: { proxy }, preview: { proxy } })
